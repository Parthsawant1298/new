#!/usr/bin/env python3
"""
Land Detection Server for FRA Atlas
Uses YOLO model to detect barren land and farmland in satellite imagery from live map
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

# Load YOLO model for land segmentation
LAND_MODEL_PATH = 'farm.pt'  # Your trained farmland/barren land segmentation model
model = None

def load_model():
    """Load the YOLO land segmentation model"""
    global model
    try:
        if os.path.exists(LAND_MODEL_PATH):
            logger.info(f"🌾 Loading YOLO land segmentation model from {LAND_MODEL_PATH}")
            model = YOLO(LAND_MODEL_PATH)
            logger.info("✅ YOLO land segmentation model loaded successfully!")
            return True
        else:
            logger.error(f"❌ Model file not found: {LAND_MODEL_PATH}")
            return False
    except Exception as e:
        logger.error(f"❌ Error loading model: {str(e)}")
        return False

def get_satellite_tile(center_lat, center_lng, zoom, bbox):
    """
    Get satellite imagery from map tile services - simplified and more reliable
    """
    try:
        # Use Google Satellite tiles - more reliable
        import math
        
        def deg2num(lat_deg, lon_deg, zoom):
            lat_rad = math.radians(lat_deg)
            n = 2.0 ** zoom
            xtile = int((lon_deg + 180.0) / 360.0 * n)
            ytile = int((1.0 - math.asinh(math.tan(lat_rad)) / math.pi) / 2.0 * n)
            return (xtile, ytile)
        
        x, y = deg2num(center_lat, center_lng, zoom)
        
        # Try multiple satellite sources for better reliability
        tile_urls = [
            f"https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={zoom}",
            f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}",
            f"https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={zoom}"
        ]
        
        for i, tile_url in enumerate(tile_urls):
            try:
                logger.info(f"🛰️ Trying satellite source {i+1}: {tile_url}")
                
                response = requests.get(tile_url, timeout=15, headers={
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                })
                response.raise_for_status()
                
                # Convert to PIL Image
                img = Image.open(io.BytesIO(response.content)).convert('RGB')
                
                # Ensure consistent size
                if img.size != (256, 256):  # Standard tile size
                    img = img.resize((640, 640), Image.LANCZOS)
                else:
                    img = img.resize((640, 640), Image.LANCZOS)
                    
                img_array = np.array(img)
                
                # Verify image is not blank or corrupted
                if np.mean(img_array) > 10 and np.std(img_array) > 5:  # Basic quality check
                    logger.info(f"� Downloaded quality satellite image: {img_array.shape}, mean={np.mean(img_array):.1f}")
                    return img_array
                else:
                    logger.warning(f"⚠️ Poor quality image from source {i+1}, trying next...")
                    continue
                    
            except Exception as e:
                logger.warning(f"⚠️ Source {i+1} failed: {str(e)}")
                continue
        
        logger.error("❌ All satellite sources failed")
        return None
        
    except Exception as e:
        logger.error(f"❌ Error in satellite fetching: {str(e)}")
        return None

def detect_land_in_image(img_array):
    """
    Detect barren land and farmland in the image using YOLO
    """
    try:
        if model is None:
            logger.error("❌ YOLO model not loaded")
            return []
        
        logger.info(f"🔍 Running YOLO land detection on image: {img_array.shape}")
        
        # Run YOLO prediction with optimized parameters
        results = model.predict(
            source=img_array,
            save=False,
            show=False,
            conf=0.25,  # Lower confidence for better detection
            iou=0.5,    # IoU threshold for NMS
            device='cpu',
            verbose=False,
            augment=True,  # Use test-time augmentation
            half=False     # Use full precision
        )
        
        detections = []
        result = results[0]  # Get first result
        
        # Process masks if they exist
        if result.masks is not None:
            masks = result.masks.data  # Get mask data
            boxes = result.boxes.data if result.boxes is not None else []
            classes = result.boxes.cls.cpu().numpy() if result.boxes is not None else []
            
            logger.info(f"🌾 Found {len(masks)} land segments")
            
            # Create separate tracking masks
            img_height, img_width = img_array.shape[:2]
            barren_mask = np.zeros((img_height, img_width), dtype=np.uint8)
            farm_mask = np.zeros((img_height, img_width), dtype=np.uint8)
            
            for i, mask in enumerate(masks):
                try:
                    # Get mask as numpy array
                    mask_np = mask.cpu().numpy()
                    
                    # Resize mask to image dimensions if needed
                    if mask_np.shape != (img_height, img_width):
                        mask_np = cv2.resize(mask_np, (img_width, img_height))
                    
                    # Convert to binary mask with proper threshold
                    binary_mask = (mask_np > 0.3).astype(np.uint8)  # Lower threshold
                    
                    # Calculate area first to filter small detections
                    area = float(np.sum(binary_mask > 0))
                    
                    # More lenient area threshold
                    if area < 50:  # Reduced minimum area
                        continue
                    
                    # Update tracking masks
                    if i < len(classes):
                        class_id = int(classes[i])
                        if class_id == 0:  # Barren-Land
                            barren_mask = np.maximum(barren_mask, binary_mask)
                        elif class_id == 1:  # Farm
                            farm_mask = np.maximum(farm_mask, binary_mask)
                    
                    # Calculate center of mass
                    y_coords, x_coords = np.where(binary_mask > 0)
                    if len(x_coords) > 0 and len(y_coords) > 0:
                        center_x = float(np.mean(x_coords))
                        center_y = float(np.mean(y_coords))
                    else:
                        center_x, center_y = float(img_width/2), float(img_height/2)
                    
                    # Get confidence score
                    confidence = float(boxes[i][4]) if i < len(boxes) else 0.8
                    
                    # Determine land type and color - USE BRIGHT COLORS
                    if i < len(classes):
                        class_id = int(classes[i])
                        land_type = "barren" if class_id == 0 else "farm"
                        # Make colors more vivid and visible
                        if class_id == 0:  # Barren
                            color = [255, 255, 0]      # Bright Yellow
                        else:  # Farm
                            color = [255, 0, 255]     # Bright Magenta/Purple
                    else:
                        land_type = "unknown"
                        color = [128, 128, 128]
                    
                    # Create colored mask for this detection with HIGH opacity
                    colored_mask = np.zeros((img_height, img_width, 4), dtype=np.uint8)  # Use RGBA
                    colored_mask[binary_mask == 1] = [color[0], color[1], color[2], 255]  # Full opacity
                    
                    # Convert mask to base64
                    _, mask_encoded = cv2.imencode('.png', colored_mask)
                    mask_base64 = base64.b64encode(mask_encoded).decode('utf-8')
                    
                    detection = {
                        'confidence': confidence,
                        'area': area,
                        'center': [center_x, center_y],  # Pixel coordinates
                        'mask_base64': mask_base64,  # Base64 encoded colored mask
                        'mask_shape': [int(img_height), int(img_width)],
                        'land_type': land_type,
                        'class_id': int(classes[i]) if i < len(classes) else -1
                    }
                    
                    detections.append(detection)
                    logger.info(f"✅ {land_type.title()} detection {i+1}: confidence={confidence:.2f}, area={area:.0f}, center=({center_x:.1f}, {center_y:.1f})")
                    
                except Exception as e:
                    logger.error(f"❌ Error processing detection {i}: {str(e)}")
                    continue
            
            logger.info(f"📊 Land Analysis: {len(detections)} individual segments detected")
            
            # Calculate coverage summary without creating combined mask
            total_pixels = img_height * img_width
            barren_pixels = np.sum(barren_mask)
            farm_pixels = np.sum(farm_mask)
            
            summary = {
                'total_detections': len(detections),
                'barren_coverage_percent': float((barren_pixels / total_pixels) * 100),
                'farm_coverage_percent': float((farm_pixels / total_pixels) * 100)
            }
            
            return detections, summary
        else:
            logger.info("🏜️ No land segments detected in image")
            return [], {'total_detections': 0, 'barren_coverage_percent': 0, 'farm_coverage_percent': 0}
        
    except Exception as e:
        logger.error(f"❌ Error in land detection: {str(e)}")
        return [], {}

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/land-detection', methods=['POST'])
def detect_land():
    """
    Detect barren land and farmland in satellite imagery
    """
    try:
        data = request.get_json()
        
        # Extract coordinates and zoom
        center_lat = float(data.get('lat', 22.5))
        center_lng = float(data.get('lng', 77.5))
        zoom = int(data.get('zoom', 12))
        
        logger.info(f"🌾 Land detection request: lat={center_lat}, lng={center_lng}, zoom={zoom}")
        
        # Calculate bounding box based on zoom level - more conservative for high zoom
        zoom_to_degree = {
            10: 0.01, 11: 0.005, 12: 0.0025, 13: 0.00125,
            14: 0.000625, 15: 0.0003125, 16: 0.00015625, 
            17: 0.000078125, 18: 0.0000390625, 19: 0.00001953125
        }
        
        degree_offset = zoom_to_degree.get(zoom, 0.001)  # Default to smaller area
        
        # For very high zoom (18+), use even smaller bbox
        if zoom >= 18:
            degree_offset = degree_offset * 2  # Make it larger for processing
        
        bbox = {
            'north': center_lat + degree_offset,
            'south': center_lat - degree_offset,
            'east': center_lng + degree_offset,
            'west': center_lng - degree_offset
        }
        
        # Get satellite imagery
        img_array = get_satellite_tile(center_lat, center_lng, zoom, bbox)
        if img_array is None:
            return jsonify({'error': 'Failed to fetch satellite imagery'}), 500
        
        # Detect land segments
        detections, summary = detect_land_in_image(img_array)
        
        response = {
            'success': True,
            'detections': detections,
            'summary': summary,
            'coordinates': {
                'lat': center_lat,
                'lng': center_lng,
                'zoom': zoom,
                'bbox': bbox
            },
            'timestamp': datetime.now().isoformat()
        }
        
        logger.info(f"✅ Land detection complete: {len(detections)} segments found")
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"❌ Error in land detection endpoint: {str(e)}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    logger.info("🌾 Starting Land Detection Server...")
    
    # Load the model
    if not load_model():
        logger.error("❌ Failed to load YOLO model. Please check the model path.")
        exit(1)
    
    logger.info("🚀 Land Detection Server starting on http://localhost:5004")
    app.run(host='0.0.0.0', port=5004, debug=False)