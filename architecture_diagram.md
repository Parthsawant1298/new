```mermaid
graph TB
    %% User Roles
    subgraph "User Roles"
        FO[Forest Officer<br/>Field Verification]
        DO[District Officer<br/>Claim Processing]
        NGO[NGO Partner<br/>Community Support]
        PA[Planning Authorities<br/>Regional Planning]
        MTA[Ministry of Tribal Affairs<br/>National Oversight]
        CL[Claimant<br/>Application Submission]
    end

    %% Frontend Layer
    subgraph "Frontend Layer (Next.js 15 + React 19)"
        subgraph "Access Portal"
            FO_P[Forest Officer Portal<br/>Field Survey • Boundary Analysis<br/>Environmental Assessment • Reports]
            DO_P[District Officer Portal<br/>OCR Processing • Claim Management<br/>DSS Integration • Scheme Analysis]
            NGO_P[NGO Partner Portal<br/>Community Support • Active Projects<br/>Resources • Impact Reports]
            PA_P[Planning Authorities Portal<br/>Regional Planning • Land Mapping<br/>Development Analysis]
            MTA_P[Ministry Portal<br/>National Dashboard • Analytics<br/>Policy Compliance • Budget]
            CL_P[Claimant Portal<br/>Application Submission • Status Tracking<br/>Document Upload]
        end

        subgraph "Public Components"
            ATLAS[FRA Atlas<br/>Interactive Maps • Choropleth Visualization]
            DSS[DSS Recommendations<br/>AI-Powered Decisions]
            SCHEMES[Scheme Analysis<br/>Eligibility Matching]
            HOME[Home Page<br/>Platform Overview]
        end
    end

    %% API Gateway Layer
    subgraph "API Gateway (Next.js API Routes)"
        API_SAVE["/api/save-claim<br/>Claim Management"]
        API_DSS["/api/dss-recommendations<br/>AI Recommendations"]
        API_SCHEMES["/api/schemes<br/>Scheme Database"]
        API_PROXY["/api/scheme-proxy<br/>External API Proxy"]
    end

    %% Backend Microservices Layer
    subgraph "Backend Microservices (Flask)"
        MAP_SVC[Map Service<br/>app.py:5005<br/>Choropleth Maps • Geospatial Data]
        LAND_SVC[Land Detection Service<br/>land_detection_server.py:5001<br/>YOLO Land Segmentation]
        WATER_SVC[Water Detection Service<br/>water_detection_server.py:5002<br/>YOLO Water Body Detection]
        SCHEME_SVC[Scheme Analysis Service<br/>scheme_analysis_server.py:5003<br/>Document Analysis • AI Matching]
        DSS_SVC[DSS Service<br/>officer_recommendation_server.py:5004<br/>Decision Support • Recommendations]
        OCR_SVC[OCR Service<br/>ocr_service.py:5006<br/>Text Extraction • Translation]
    end

    %% AI/ML Components
    subgraph "AI/ML Components"
        YOLO_MODELS[YOLO Models<br/>best.pt: Water Detection<br/>farm.pt: Land/Farm Detection]
        LLM_ENGINE[LLM Engine (OpenRouter)<br/>GPT • Gemini • Llama • Qwen<br/>Text Analysis • Recommendations]
        NLP_MODELS[NLP Models<br/>Language Detection • Translation<br/>Document Understanding]
    end

    %% Database Layer
    subgraph "Database Layer"
        MONGODB[(MongoDB<br/>fra_database)]
        FRA_CLAIMS[FRA Claims Collection<br/>Claimant Data • Status • GPS]
        DSS_RECOMMENDATIONS[DSS Recommendations<br/>AI Analysis • Risk Scores]
        SCHEMES_DB[Schemes Collection<br/>Government Schemes • Eligibility]
        USERS_DB[Users Collection<br/>Roles • Authentication]
    end

    %% Data Sources
    subgraph "Data Sources"
        GEO_DATA[Geospatial Data<br/>GeoJSON Files • District Boundaries<br/>State Maps (MP, Odisha, Telangana, Tripura)]
        SATELLITE_DATA[Satellite Imagery<br/>Google Maps • ArcGIS<br/>Real-time Tile Fetching]
        GOV_APIS[Government APIs<br/>Scheme Information • Tribal Data<br/>Policy Documents]
        CSV_DATA[CSV Datasets<br/>Forest Cover • Agriculture • Water Bodies<br/>Homestead Density]
    end

    %% Data Flow
    FO --> FO_P
    DO --> DO_P
    NGO --> NGO_P
    PA --> PA_P
    MTA --> MTA_P
    CL --> CL_P

    FO_P --> API_SAVE
    DO_P --> API_SAVE
    NGO_P --> API_SAVE
    PA_P --> API_SAVE
    MTA_P --> API_SAVE
    CL_P --> API_SAVE

    API_SAVE --> MAP_SVC
    API_DSS --> DSS_SVC
    API_SCHEMES --> SCHEME_SVC
    API_PROXY --> SCHEME_SVC

    MAP_SVC --> GEO_DATA
    LAND_SVC --> SATELLITE_DATA
    WATER_SVC --> SATELLITE_DATA
    SCHEME_SVC --> GOV_APIS
    OCR_SVC --> LLM_ENGINE

    LAND_SVC --> YOLO_MODELS
    WATER_SVC --> YOLO_MODELS
    DSS_SVC --> LLM_ENGINE
    SCHEME_SVC --> LLM_ENGINE

    MAP_SVC --> MONGODB
    DSS_SVC --> MONGODB
    SCHEME_SVC --> MONGODB
    OCR_SVC --> MONGODB

    %% Styling
    classDef users fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef frontend fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef api fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef backend fill:#e8f5e8,stroke:#1b5e20,stroke-width:2px
    classDef ai fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef database fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef data fill:#fafafa,stroke:#424242,stroke-width:2px

    class FO,DO,NGO,PA,MTA,CL users
    class FO_P,DO_P,NGO_P,PA_P,MTA_P,CL_P,HOME,ATLAS,DSS,SCHEMES frontend
    class API_SAVE,API_DSS,API_SCHEMES,API_PROXY api
    class MAP_SVC,LAND_SVC,WATER_SVC,SCHEME_SVC,DSS_SVC,OCR_SVC backend
    class YOLO_MODELS,LLM_ENGINE,NLP_MODELS ai
    class MONGODB,FRA_CLAIMS,DSS_RECOMMENDATIONS,SCHEMES_DB,USERS_DB database
    class GEO_DATA,SATELLITE_DATA,GOV_APIS,CSV_DATA data
```