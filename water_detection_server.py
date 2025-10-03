#!/usr/bin/env python3
"""
Water Detection Server for FRA Atlas
Uses YOLO model to detect water bodies in satellite imagery from live map
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
import cv2
import numpy as np
import requests
import io
from PIL import Image
import base64
import logging
import json
from datetime import datetime
import os

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load YOLO model
MODEL_PATH = 'best.pt'  # Your trained water segmentation model
model = None

def load_model():
    """Load the YOLO water segmentation model"""
    global model
    try:
        if os.path.exists(MODEL_PATH):
            logger.info(f"Loading YOLO model from {MODEL_PATH}")
            model = YOLO(MODEL_PATH)
            logger.info("✅ YOLO water segmentation model loaded successfully!")
            return True
        else:
            logger.error(f"❌ Model file not found: {MODEL_PATH}")
            return False
    except Exception as e:
        logger.error(f"❌ Error loading model: {str(e)}")
        return False

def get_satellite_tile(center_lat, center_lng, zoom, bbox):
    """
    Get satellite imagery from map tile services
    """
    try:
        # Use Esri World Imagery (same as your map)
        # Calculate tile coordinates
        tile_size = 640  # Standard tile size
        
        # Get tile URL for the area
        # Using Esri ArcGIS satellite imagery
        base_url = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export"
        
        # Define bounding box for the request
        params = {
            'bbox': f"{bbox['west']},{bbox['south']},{bbox['east']},{bbox['north']}",
            'bboxSR': '4326',  # WGS84
            'imageSR': '4326',
            'size': f"{tile_size},{tile_size}",
            'format': 'jpg',
            'f': 'image'
        }
        
        logger.info(f"🛰️ Requesting satellite tile for center: ({center_lat:.6f}, {center_lng:.6f}), zoom: {zoom}")
        
        response = requests.get(base_url, params=params, timeout=10)
        
        if response.status_code == 200:
            # Convert to PIL Image
            image = Image.open(io.BytesIO(response.content))
            # Convert to numpy array
            img_array = np.array(image)
            
            # Convert RGB to BGR for OpenCV
            if len(img_array.shape) == 3 and img_array.shape[2] == 3:
                img_bgr = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
            else:
                img_bgr = img_array
                
            logger.info(f"✅ Got satellite image: {img_bgr.shape}")
            return img_bgr
        else:
            logger.error(f"❌ Failed to get satellite tile: {response.status_code}")
            return None
            
    except Exception as e:
        logger.error(f"❌ Error getting satellite tile: {str(e)}")
        return None

def detect_water_in_image(img_array):
    """
    Detect water bodies in the image using YOLO
    """
    try:
        if model is None:
            logger.error("❌ YOLO model not loaded")
            return []
        
        logger.info(f"🔍 Running YOLO detection on image: {img_array.shape}")
        
        # Run YOLO prediction
        results = model.predict(
            source=img_array,
            save=False,
            show=False,
            conf=0.3,  # Lower confidence for better detection
            device='cpu',  # Use CPU for server deployment
            verbose=False
        )
        
        detections = []
        result = results[0]  # Get first result
        
        # Process masks if they exist
        if result.masks is not None:
            masks = result.masks.data  # Get mask data
            boxes = result.boxes.data if result.boxes is not None else []
            
            logger.info(f"💧 Found {len(masks)} water segments")
            
            for i, mask in enumerate(masks):
                try:
                    # Get mask as numpy array
                    mask_np = mask.cpu().numpy()
                    
                    # Resize mask to image dimensions if needed
                    if mask_np.shape != img_array.shape[:2]:
                        mask_np = cv2.resize(mask_np, (img_array.shape[1], img_array.shape[0]))
                    
                    # Convert to binary mask
                    binary_mask = (mask_np > 0.5).astype(np.uint8)
                    
                    # Find contours
                    contours, _ = cv2.findContours(binary_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
                    
                    if len(contours) > 0:
                        # Get the largest contour
                        largest_contour = max(contours, key=cv2.contourArea)
                        area = cv2.contourArea(largest_contour)
                        
                        # Skip very small detections
                        if area < 100:  # Minimum area threshold
                            continue
                        
                        # Simplify contour to reduce points
                        epsilon = 0.02 * cv2.arcLength(largest_contour, True)
                        simplified_contour = cv2.approxPolyDP(largest_contour, epsilon, True)
                        
                        # Convert contour to list of points
                        mask_points = []
                        for point in simplified_contour:
                            x, y = point[0]
                            mask_points.append([float(x), float(y)])
                        
                        # Calculate center of mass
                        M = cv2.moments(largest_contour)
                        if M["m00"] != 0:
                            center_x = int(M["m10"] / M["m00"])
                            center_y = int(M["m01"] / M["m00"])
                        else:
                            center_x, center_y = int(img_array.shape[1]/2), int(img_array.shape[0]/2)
                        
                        # Get confidence score
                        confidence = float(boxes[i][4]) if i < len(boxes) else 0.8
                        
                        detection = {
                            'confidence': confidence,
                            'area': float(area),
                            'center': [center_x, center_y],  # Pixel coordinates
                            'mask': mask_points,  # Simplified polygon points
                            'bbox': [
                                float(np.min(simplified_contour[:, :, 0])),
                                float(np.min(simplified_contour[:, :, 1])),
                                float(np.max(simplified_contour[:, :, 0])),
                                float(np.max(simplified_contour[:, :, 1]))
                            ]
                        }
                        
                        detections.append(detection)
                        logger.info(f"✅ Water detection {i+1}: confidence={confidence:.2f}, area={area:.0f}, center=({center_x}, {center_y})")
                        
                except Exception as e:
                    logger.error(f"❌ Error processing detection {i}: {str(e)}")
                    continue
        else:
            logger.info("🏜️ No water detected in image")
        
        return detections
        
    except Exception as e:
        logger.error(f"❌ Error in water detection: {str(e)}")
        return []

def pixel_to_geo_coordinates(detections, center_lat, center_lng, zoom, img_width, img_height):
    """
    Convert pixel coordinates to geographic coordinates
    """
    try:
        # Calculate degrees per pixel at this zoom level
        degrees_per_pixel_lat = 360 / (256 * (2 ** zoom))
        degrees_per_pixel_lng = 360 / (256 * (2 ** zoom)) / np.cos(np.radians(center_lat))
        
        # Image center in pixels
        img_center_x = img_width / 2
        img_center_y = img_height / 2
        
        geo_detections = []
        
        for detection in detections:
            # Convert center coordinates
            pixel_x, pixel_y = detection['center']
            
            # Calculate offset from image center
            dx_pixels = pixel_x - img_center_x
            dy_pixels = img_center_y - pixel_y  # Flip Y axis (image Y increases down, lat increases up)
            
            # Convert to geographic coordinates
            geo_lng = center_lng + (dx_pixels * degrees_per_pixel_lng)
            geo_lat = center_lat + (dy_pixels * degrees_per_pixel_lat)
            
            # Convert mask points
            geo_mask = []
            for point in detection['mask']:
                px, py = point
                dx = px - img_center_x
                dy = img_center_y - py
                
                mask_lng = center_lng + (dx * degrees_per_pixel_lng)
                mask_lat = center_lat + (dy * degrees_per_pixel_lat)
                geo_mask.append([mask_lat, mask_lng])
            
            geo_detection = {
                'confidence': detection['confidence'],
                'area': detection['area'],
                'geo_center': [geo_lat, geo_lng],
                'center': detection['center'],  # Keep pixel coordinates too
                'mask': geo_mask,  # Geographic coordinates for polygon
                'mask_pixels': detection['mask'],  # Keep pixel coordinates
                'bbox': detection['bbox']
            }
            
            geo_detections.append(geo_detection)
            logger.info(f"🌍 Converted to geo: center=({geo_lat:.6f}, {geo_lng:.6f})")
        
        return geo_detections
        
    except Exception as e:
        logger.error(f"❌ Error converting coordinates: {str(e)}")
        return detections

@app.route('/api/water-detection', methods=['POST'])
def detect_water():
    """
    Main water detection endpoint
    """
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No JSON data provided'
            }), 400
        
        # Extract parameters
        center = data.get('center', [22.5, 77.5])
        zoom = data.get('zoom', 14)
        bounds = data.get('bounds', {})
        confidence_threshold = data.get('confidence', 0.3)
        
        center_lat, center_lng = center
        
        logger.info(f"🎯 Water detection request: center=({center_lat:.6f}, {center_lng:.6f}), zoom={zoom}")
        
        # Get satellite imagery
        satellite_image = get_satellite_tile(center_lat, center_lng, zoom, bounds)
        
        if satellite_image is None:
            return jsonify({
                'success': False,
                'error': 'Failed to get satellite imagery'
            }), 500
        
        # Detect water in the image
        detections = detect_water_in_image(satellite_image)
        
        # Convert pixel coordinates to geographic coordinates
        geo_detections = pixel_to_geo_coordinates(
            detections, center_lat, center_lng, zoom, 
            satellite_image.shape[1], satellite_image.shape[0]
        )
        
        # Filter by confidence threshold
        filtered_detections = [
            d for d in geo_detections 
            if d['confidence'] >= confidence_threshold
        ]
        
        response = {
            'success': True,
            'detections': filtered_detections,
            'total_detected': len(filtered_detections),
            'image_size': [satellite_image.shape[1], satellite_image.shape[0]],
            'center': center,
            'zoom': zoom,
            'timestamp': datetime.now().isoformat()
        }
        
        logger.info(f"✅ Detection complete: {len(filtered_detections)} water bodies found")
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"❌ Error in water detection API: {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/model-info', methods=['GET'])
def model_info():
    """Get model information"""
    if model is None:
        return jsonify({
            'model_loaded': False,
            'error': 'Model not loaded'
        })
    
    return jsonify({
        'model_loaded': True,
        'model_path': MODEL_PATH,
        'device': str(model.device),
        'model_type': 'YOLO segmentation'
    })

if __name__ == '__main__':
    # Load the model on startup
    if load_model():
        logger.info("🚀 Starting Water Detection Server on port 5003...")
        app.run(host='0.0.0.0', port=5003, debug=False)
    else:
        logger.error("❌ Failed to start server - model loading failed")