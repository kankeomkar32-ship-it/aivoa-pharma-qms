from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from langchain_groq import ChatGroq

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ComplaintRequest(BaseModel):
    text: str

    groq_api_key: str | None = os.getenv("GROQ_API_KEY")

@app.post("/api/process-complaint")
async def process_complaint(request: ComplaintRequest):
    try:
        complaint_text = request.text
        
        system_prompt = (
            "You are an expert Pharma Quality Management System (QMS) AI Agent specialized in API and FDF manufacturing.\n"
            "Analyze the following customer/quality complaint and provide a structured breakdown.\n\n"
            "Format your output clearly into these exact sections:\n"
            "1. 📌 EXTRACTED DETAILS:\n"
            "   - Product Name:\n"
            "   - Batch Number:\n"
            "   - Defect Type:\n"
            "   - Risk Classification (Critical / Major / Minor):\n\n"
            "2. 🔍 ROOT CAUSE ANALYSIS (RCA):\n"
            "   - Detailed analysis based on GMP guidelines.\n\n"
            "3. 🛡️ CORRECTIVE AND PREVENTIVE ACTIONS (CAPA):\n"
            "   - Immediate containment steps.\n"
            "   - Long-term preventive actions.\n"
        )

        llm = ChatGroq(
            temperature=0.2,
            model_name="llama-3.3-70b-versatile",
            groq_api_key=GROQ_API_KEY
        )
        
        response = llm.invoke(f"{system_prompt}\n\nComplaint Text:\n{complaint_text}")
        
        return {
            "status": "success",
            "data": {
                "extracted_info": response.content,
                "analysis_and_capa": "Generated via Groq LLM (Llama 3.3 70B) Agent"
            }
        }
    except Exception as e:
        return {
            "status": "error",
            "data": {
                "extracted_info": f"Error calling Groq API: {str(e)}",
                "analysis_and_capa": "Please check internet connection or API quota."
            }
        }
