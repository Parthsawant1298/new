# -*- coding: utf-8 -*-
import pandas as pd
import geopandas as gpd
import folium
from flask import Flask, render_template_string, jsonify, request
from flask_cors import CORS
import difflib
import re
import logging
import json

# Set up logging for better debugging
logging.basicConfig(level=logging.INFO)

app = Flask(__name__)
CORS(app)

# --- Configuration & Helpers ---

# Helper function to standardize district names
def standardize_name(name):
    """Standardizes a string by removing non-alphanumeric characters and converting to lowercase."""
    if pd.isnull(name):
        return ''
    # Only keep alphanumeric characters (and spaces)
    return re.sub(r'[^a-zA-Z0-9\s]', '', name).strip().lower()

# Supported states and their folder/geojson/csv naming conventions
STATE_CONFIG = {
    'Madhya_Pradhesh': {
        'folder': 'Madhya_Pradhesh',
        'geojson': 'madhya-pradesh.geojson',
        'data_sources': {
            'forest_cover_percent': ('forest_cover.csv', 'Forest_Cover_Percent', 'Forest Cover (%)'),
            'agricultural_land': ('agriculture_land.csv', 'Net_Sown_Area(ha)', 'Net Sown Area (ha)'),
            'water_bodies': ('water_bodies.csv', 'Water_Percentage_of_District', 'Water Percentage of District (%)'),
            'homesteads': ('homesteads.csv', 'Density_per_sqkm', 'Homestead Density (per sqkm)')
        }
    },
    'Odisha': {
        'folder': 'Odisha',
        'geojson': 'odisha.geojson',
        'data_sources': {
            'forest_cover_percent': ('forest_cover_odisha.csv', 'Forest_Cover_Percent', 'Forest Cover (%)'),
            'agricultural_land': ('agriculture_land_odisha.csv', 'Net_Sown_Area(ha)', 'Net Sown Area (ha)'),
            'water_bodies': ('water_bodies_odisha.csv', 'Water_Percentage_of_District', 'Water Percentage of District (%)'),
            'homesteads': ('homesteads_odisha.csv', 'Density_per_sqkm', 'Homestead Density (per sqkm)')
        }
    },
    'Tripura': {
        'folder': 'Tripura',
        'geojson': 'tripura.geojson',
        'data_sources': {
            'forest_cover_percent': ('forest_cover_tripura.csv', 'Forest_Cover_Percent', 'Forest Cover (%)'),
            'agricultural_land': ('agriculture_land_tripura.csv', 'Net_Sown_Area(ha)', 'Net Sown Area (ha)'),
            'water_bodies': ('water_bodies_tripura.csv', 'Water_Percentage_of_District', 'Water Percentage of District (%)'),
            'homesteads': ('homesteads_tripura.csv', 'Density_per_sqkm', 'Homestead Density (per sqkm)')
        }
    },
    'Telangana': {
        'folder': 'Telangana',
        'geojson': 'telengana.geojson',
        'data_sources': {
            'forest_cover_percent': ('forest_cover_telangana.csv', 'Forest_Cover_Percent', 'Forest Cover (%)'),
            'agricultural_land': ('agriculture_land_telengana.csv', 'Net_Sown_Area(ha)', 'Net Sown Area (ha)'),
            'water_bodies': ('water_bodies_telengana.csv', 'Water_Percentage_of_District', 'Water Percentage of District (%)'),
            'homesteads': ('homesteads_telengana.csv', 'Density_per_sqkm', 'Homestead Density (per sqkm)')
        }
    }
}

# Global variables to hold loaded data
state_map_data = None
data_mapping = {}
current_state = None

# --- Data Loading and Preprocessing ---
def load_all_data(state_name):
    global state_map_data, data_mapping, current_state
    try:
        config = STATE_CONFIG.get(state_name)
        if not config:
            raise ValueError(f"State '{state_name}' not supported.")

        geojson_path = f"data/{config['folder']}/{config['geojson']}"
        state_map_data = gpd.read_file(geojson_path)

        # Standardize the district names in the GeoJSON file (using 'district' column)
        state_map_data['STNAME_std'] = state_map_data['district'].apply(standardize_name)
        state_map_data['STNAME'] = state_map_data['district']

        # Load and process all CSV data files for the state
        data_mapping.clear()
        for data_type, (csv_file, column_name, legend_name) in config['data_sources'].items():
            csv_path = f"data/{config['folder']}/{csv_file}"
            data_df = pd.read_csv(csv_path)
            data_df['STNAME_std'] = data_df['STNAME'].apply(standardize_name)
            data_mapping[data_type] = (data_df, column_name, legend_name)

        current_state = state_name
        logging.info(f"Data loaded for {state_name}")

    except Exception as e:
        logging.error(f"Error loading data for {state_name}: {e}")
        state_map_data = None
        data_mapping = {}
        current_state = None

# --- Fuzzy Matching / Data Merging Function ---
def merge_data_to_geojson(data_df, geo_df, data_col, key_col='STNAME_std'):
    """
    Merges data from a DataFrame to a GeoDataFrame using fuzzy matching for robust
    name resolution and handles NaN values.
    """
    if data_df is None or geo_df is None:
        return None

    geojson_names = geo_df[key_col].unique().tolist()

    # Create a mapping dictionary from data names to the best GeoJSON match
    name_map = {}
    for data_name in data_df[key_col].unique():
        # Using a cutoff of 0.8 to ensure good matches
        match = difflib.get_close_matches(data_name, geojson_names, n=1, cutoff=0.8)
        if match:
            name_map[data_name] = match[0]

    data_df['matched_key'] = data_df[key_col].apply(lambda x: name_map.get(x, None))

    # Filter out rows that didn't match anything (matched_key is None)
    data_to_merge = data_df[data_df['matched_key'].notna()][['matched_key', data_col]].drop_duplicates(subset=['matched_key'])

    # Perform the merge
    merged_gdf = geo_df.merge(
        data_to_merge,
        left_on=key_col,
        right_on='matched_key',
        how='left'
    ).drop(columns=['matched_key'])

    # **CRITICAL FIX:** Explicitly fill NaN values with 0.
    # This addresses the problem of missing data causing a uniform (often black) choropleth rendering failure.
    merged_gdf[data_col] = pd.to_numeric(merged_gdf[data_col], errors='coerce').fillna(0)

    logging.info(f"Merge check for {data_col}: {merged_gdf[data_col].isnull().sum()} NaN values remaining after fill.")

    return merged_gdf

# --- Map Generation Function ---
def create_choropleth_map(state_name, data_type):
    """
    Generates a Folium map with a choropleth layer for the selected data type.
    """
    if data_type not in data_mapping or state_map_data is None:
        return "<p>Error: Invalid data type or data failed to load. Check server logs.</p>"

    data_df, column_name, legend_name = data_mapping[data_type]
    merged_gdf = merge_data_to_geojson(data_df, state_map_data, column_name)

    if merged_gdf is None:
        return "<p>Error: Data merge failed. Check district name matching in files.</p>"

    merged_geojson = json.loads(merged_gdf.to_json())

    # Set map location to the approximate center of each state
    state_centers = {
        'Madhya_Pradhesh': [23.5, 78.5],
        'Odisha': [20.95, 85.1],
        'Tripura': [23.94, 91.97],
        'Telangana': [18.15, 79.0]
    }

    center = state_centers.get(state_name, [23.5, 78.5])

    tile_layer = request.args.get('tile', 'Esri WorldImagery')
    tile_map = {
        'OpenStreetMap': 'OpenStreetMap',
        'Esri WorldImagery': 'Esri WorldImagery',
        'CartoDB Positron': 'CartoDB positron',
        'Stamen Terrain': 'Stamen Terrain',
        'Stamen Toner': 'Stamen Toner'
    }

    folium_tile = tile_map.get(tile_layer, 'Esri WorldImagery')

    m = folium.Map(
        location=center,
        zoom_start=7,
        tiles=folium_tile,
        attr=folium_tile
    )

    # --- Color mapping for each data type ---
    color_map = {
        'water_bodies': 'Blues',        # Blue
        'forest_cover_percent': 'Greens',  # Green
        'agricultural_land': 'YlOrBr',  # Yellow (YlOrBr is more yellow than YlGnBu)
        'homesteads': 'Reds'            # Red
    }

    fill_color = color_map.get(data_type, 'YlGnBu')

    # --- Quantile bins for agricultural land ---
    bins = None
    if data_type == 'agricultural_land':
        try:
            non_zero_values = merged_gdf[column_name][merged_gdf[column_name] > 0]
            if len(non_zero_values) > 5:
                bins_list = non_zero_values.quantile([0.0, 0.2, 0.4, 0.6, 0.8, 1.0]).tolist()
                if merged_gdf[column_name].min() < bins_list[0]:
                    bins_list.insert(0, merged_gdf[column_name].min())
                bins = sorted(list(set(bins_list)))
        except Exception as e:
            logging.warning(f"Could not calculate quantile bins for {data_type}: {e}. Falling back to default linear scale.")
            bins = None

    line_opacity = 0.4

    choropleth_kwargs = dict(
        geo_data=merged_geojson,
        name='Choropleth',
        data=merged_gdf,
        columns=['STNAME_std', column_name],
        key_on='feature.properties.STNAME_std',
        fill_color=fill_color,
        fill_opacity=0.75,
        line_opacity=line_opacity,
        legend_name=legend_name,
        highlight=True
    )

    if bins is not None:
        choropleth_kwargs['bins'] = bins

    folium.Choropleth(**choropleth_kwargs).add_to(m)

    style_function = lambda x: {
        'fillColor': '#ffffff',
        'color':'#000000',
        'fillOpacity': 0.1,
        'weight': 0.1
    }

    highlight_function = lambda x: {
        'fillColor': '#000000',
        'color':'#000000',
        'fillOpacity': 0.5,
        'weight': 0.1
    }

    NIL = folium.features.GeoJson(
        merged_geojson,
        style_function=style_function,
        control=False,
        highlight_function=highlight_function,
        tooltip=folium.features.GeoJsonTooltip(
            fields=['STNAME', column_name],
            aliases=['District:', f'{legend_name}:'],
            style=("background-color: white; color: #333333; font-family: arial; font-size: 12px; padding: 10px;")
        )
    )
    m.add_child(NIL)
    folium.LayerControl().add_to(m)
    return m._repr_html_()

# --- API endpoints ---
@app.route("/api/geojson/<data_type>")
def get_geojson_with_data(data_type):
    try:
        if current_state is None:
            load_all_data("Madhya_Pradhesh")

        if data_type not in data_mapping or state_map_data is None:
            return jsonify({"error": "Invalid data type or data failed to load"}), 400

        data_df, column_name, legend_name = data_mapping[data_type]
        merged_gdf = merge_data_to_geojson(data_df, state_map_data, column_name)

        if merged_gdf is None:
            return jsonify({"error": "Data merge failed"}), 500

        geojson_str = merged_gdf.to_json()
        geojson_data = json.loads(geojson_str)

        response = {
            "geojson": geojson_data,
            "column_name": column_name,
            "legend_name": legend_name
        }

        return jsonify(response)

    except Exception as e:
        logging.error(f"Error in get_geojson_with_data: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/api/choropleth/<state>/<data_type>")
def get_choropleth_data(state, data_type):
    try:
        # Load data for the specified state
        load_all_data(state)

        if data_type not in data_mapping or state_map_data is None:
            return jsonify({"error": "Invalid data type or data failed to load"}), 400

        data_df, column_name, legend_name = data_mapping[data_type]
        merged_gdf = merge_data_to_geojson(data_df, state_map_data, column_name)

        if merged_gdf is None:
            return jsonify({"error": "Data merge failed"}), 500

        # Add state name to each feature for individual state requests with proper formatting
        state_name_mapping = {
            'Madhya_Pradhesh': 'Madhya Pradesh',
            'Odisha': 'Odisha',
            'Tripura': 'Tripura',
            'Telangana': 'Telangana'
        }
        state_display_name = state_name_mapping.get(state, state.replace('_', ' '))
        merged_gdf['state_name'] = state_display_name

        geojson_str = merged_gdf.to_json()
        geojson_data = json.loads(geojson_str)

        response = {
            "geojson": geojson_data,
            "column_name": column_name,
            "legend_name": legend_name,
            "state_name": state_display_name
        }

        return jsonify(response)

    except Exception as e:
        logging.error(f"Error in get_choropleth_data: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/api/data-types")
def get_data_types():
    return jsonify({
        "data_types": [
            {"id": "forest_cover_percent", "name": "Forest Cover (%)", "icon": ""},
            {"id": "agricultural_land", "name": "Agricultural Land", "icon": ""},
            {"id": "water_bodies", "name": "Water Bodies", "icon": ""},
            {"id": "homesteads", "name": "Homesteads", "icon": ""}
        ],
        "states": [
            {"id": "Madhya_Pradhesh", "name": "Madhya Pradesh"},
            {"id": "Odisha", "name": "Odisha"},
            {"id": "Tripura", "name": "Tripura"},
            {"id": "Telangana", "name": "Telangana"}
        ]
    })

@app.route("/api/health")
def health_check():
    return jsonify({
        "status": "healthy",
        "current_state": current_state,
        "data_loaded": state_map_data is not None,
        "available_data_types": list(data_mapping.keys()),
        "supported_states": list(STATE_CONFIG.keys())
    })

# --- HTML Template ---
HTML_TEMPLATE = """
<!DOCTYPE html>
<html>
    <head>
        <title>Indian States District Map</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            html, body { height: 100%; margin: 0; padding: 0; }
            #map { height: 100%; }
            .dropdown-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000;
                background-color: rgba(255, 255, 255, 0.9);
                padding: 15px;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                border: 1px solid #ddd;
            }
            select {
                padding: 8px;
                border-radius: 5px;
                border: 1px solid #ccc;
                margin: 5px 0;
                width: 200px;
                font-size: 14px;
            }
            label {
                display: block;
                margin-top: 10px;
                font-weight: bold;
                color: #333;
            }
            .title {
                font-size: 18px;
                font-weight: bold;
                margin-bottom: 10px;
                color: #2c3e50;
            }
        </style>
    </head>
    <body>
        <div class="dropdown-container">
            <div class="title">🌍 FRA Atlas Dashboard</div>
            <label for="state-selector">State:</label>
            <select id="state-selector">
                <option value="Show_All" {% if state_name == 'Show_All' %}selected{% endif %}>Show All States</option>
                <option value="Madhya_Pradhesh" {% if state_name == 'Madhya_Pradhesh' %}selected{% endif %}>Madhya Pradesh</option>
                <option value="Odisha" {% if state_name == 'Odisha' %}selected{% endif %}>Odisha</option>
                <option value="Tripura" {% if state_name == 'Tripura' %}selected{% endif %}>Tripura</option>
                <option value="Telangana" {% if state_name == 'Telangana' %}selected{% endif %}>Telangana</option>
            </select>
            <br>
            <label for="map-selector">Data Type:</label>
            <select id="map-selector">
                <option value="forest_cover_percent" {% if data_type == 'forest_cover_percent' %}selected{% endif %}>🌲 Forest Cover (%)</option>
                <option value="agricultural_land" {% if data_type == 'agricultural_land' %}selected{% endif %}>🌾 Agricultural Land</option>
                <option value="water_bodies" {% if data_type == 'water_bodies' %}selected{% endif %}>💧 Water Bodies</option>
                <option value="homesteads" {% if data_type == 'homesteads' %}selected{% endif %}>🏠 Homesteads</option>
            </select>
            <br>
            <label for="tile-selector">Map Style:</label>
            <select id="tile-selector">
                <option value="Esri WorldImagery">🛰️ Satellite</option>
                <option value="OpenStreetMap">🗺️ Standard</option>
                <option value="CartoDB Positron">🧭 Light</option>
                <option value="Stamen Terrain">🏞️ Terrain</option>
                <option value="Stamen Toner">📰 Monochrome</option>
            </select>
        </div>
        <div id="map">{{ map_content | safe }}</div>
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                var stateSelector = document.getElementById('state-selector');
                var mapSelector = document.getElementById('map-selector');
                var tileSelector = document.getElementById('tile-selector');
                var urlParams = new URLSearchParams(window.location.search);
                stateSelector.addEventListener('change', function() {
                    urlParams.set('state', this.value);
                    window.location.search = urlParams.toString();
                });
                mapSelector.addEventListener('change', function() {
                    urlParams.set('data_type', this.value);
                    window.location.search = urlParams.toString();
                });
                tileSelector.addEventListener('change', function() {
                    urlParams.set('tile', this.value);
                    window.location.search = urlParams.toString();
                });
                if (urlParams.get('state')) stateSelector.value = urlParams.get('state');
                if (urlParams.get('data_type')) mapSelector.value = urlParams.get('data_type');
                if (urlParams.get('tile')) tileSelector.value = urlParams.get('tile');
            });
        </script>
    </body>
</html>
"""

# --- Combined States Map Function ---
def create_combined_states_map(data_type):
    """
    Creates a single map showing all states combined with choropleth data
    """
    try:
        # Initialize combined geodataframe and data
        all_geodata = []
        all_data = []

        # Load data for all states
        for state_name in ['Madhya_Pradhesh', 'Odisha', 'Tripura', 'Telangana']:
            load_all_data(state_name)

            if data_type in data_mapping and state_map_data is not None:
                data_df, column_name, legend_name = data_mapping[data_type]
                merged_gdf = merge_data_to_geojson(data_df, state_map_data, column_name)

                if merged_gdf is not None:
                    # Add state identifier to each feature
                    merged_gdf['state_name'] = state_name.replace('_', ' ')
                    all_geodata.append(merged_gdf)

        if not all_geodata:
            return "<p>Error: No data available for any states</p>"

        # Combine all geodataframes
        import pandas as pd
        combined_gdf = pd.concat(all_geodata, ignore_index=True)
        combined_geojson = json.loads(combined_gdf.to_json())

        # Get the data column info from the last loaded state
        data_df, column_name, legend_name = data_mapping[data_type]

        # Create the map centered on India
        m = folium.Map(
            location=[22.5, 77.5],  # Center of India
            zoom_start=5,
            tiles='OpenStreetMap',
            attr='OpenStreetMap'
        )

        # Color mapping for each data type
        color_map = {
            'water_bodies': 'Blues',
            'forest_cover_percent': 'Greens',
            'agricultural_land': 'YlOrBr',
            'homesteads': 'Reds'
        }

        fill_color = color_map.get(data_type, 'YlGnBu')

        # Add choropleth layer
        folium.Choropleth(
            geo_data=combined_geojson,
            name='All States Choropleth',
            data=combined_gdf,
            columns=['STNAME_std', column_name],
            key_on='feature.properties.STNAME_std',
            fill_color=fill_color,
            fill_opacity=0.75,
            line_opacity=0.4,
            legend_name=f"{legend_name} - All States",
            highlight=True
        ).add_to(m)

        # Add interactive layer with tooltips
        folium.features.GeoJson(
            combined_geojson,
            style_function=lambda x: {
                'fillColor': '#ffffff',
                'color': '#000000',
                'fillOpacity': 0.1,
                'weight': 0.1
            },
            control=False,
            highlight_function=lambda x: {
                'fillColor': '#000000',
                'color': '#000000',
                'fillOpacity': 0.5,
                'weight': 0.1
            },
            tooltip=folium.features.GeoJsonTooltip(
                fields=['STNAME', 'state_name', column_name],
                aliases=['District:', 'State:', f'{legend_name}:'],
                style=("background-color: white; color: #333333; font-family: arial; font-size: 12px; padding: 10px;")
            )
        ).add_to(m)

        folium.LayerControl().add_to(m)
        return m._repr_html_()

    except Exception as e:
        logging.error(f"Error creating combined states map: {e}")
        return f"<p>Error creating combined map: {e}</p>"

@app.route('/')
def index():
    return render_map()

@app.route('/map')
def render_map():
    state_name = request.args.get('state', 'Show_All')  # Default to Show_All
    data_type = request.args.get('data_type', 'forest_cover_percent')

    # --- Show all states on single map ---
    if state_name == 'Show_All':
        map_html = create_combined_states_map(data_type)
        return render_template_string(
            HTML_TEMPLATE,
            map_content=map_html,
            data_type=data_type,
            state_name=state_name
        )

    # --- Single state ---
    load_all_data(state_name)
    if data_type not in data_mapping:
        return "404: Map not found", 404

    map_html = create_choropleth_map(state_name, data_type)
    return render_template_string(
        HTML_TEMPLATE,
        map_content=map_html,
        data_type=data_type,
        state_name=state_name
    )

if __name__ == '__main__':
    print("🚀 STARTING MULTI-STATE CHOROPLETH MAP SERVER")
    print("📊 Available at: http://localhost:5005")
    print("🗺️ Supported States: Madhya Pradesh, Odisha, Tripura, Telangana")
    app.run(debug=True, host='0.0.0.0', port=5005)