
# ProspectPilot — Agentic AI Lead Intelligence Platform

ProspectPilot is a multi-agent AI platform that automates sales prospect discovery, research, qualification, and enrichment. It transforms time-consuming manual research into an intelligent, automated workflow using LLMs, Retrieval-Augmented Generation (RAG), and Model Context Protocol (MCP).

## Key Results

| Metric | Result |
|---|---|
| Reduction in research time | 60% |
| Specialized AI agents | 4 |
| MCP server integrations | 4 |
| RAG knowledge base | 10,000+ chunks |
| Backend REST APIs | 10+ |

## Problem Statement

Traditional sales prospecting requires teams to manually search for potential customers, analyse company information, identify relevant contacts, and qualify leads.

This process is time-consuming, difficult to scale, and often produces inconsistent results.

ProspectPilot addresses these challenges by automating research through coordinated AI agents and external data integrations.

## Key Features

- AI-powered prospect discovery and research
- Multi-agent orchestration using LangGraph
- Intelligent lead qualification based on Ideal Customer Profiles (ICP)
- Context-aware retrieval using RAG
- External tool integrations through MCP
- Structured lead information and enrichment
- Interactive React and TypeScript frontend
- FastAPI-powered backend

## System Architecture

```mermaid
flowchart TD
    A[User Research Request] --> B[React + TypeScript Frontend]
    B --> C[FastAPI Backend]
    C --> D[LangGraph Orchestrator]

    D --> E[Specialized AI Agents]
    E --> F[Discovery and Research]
    E --> G[Qualification and Enrichment]

    E <--> H[MCP Tool Layer]
    H --> I[External Data Sources]

    E <--> J[RAG Pipeline]
    J --> K[Vector Knowledge Base]

    E <--> L[Gemini LLM]

    E --> M[Structured Lead Results]
    M --> C
    C --> B
```

## How It Works

1. The user submits a prospecting request and target customer criteria.
2. The LangGraph orchestrator coordinates specialized AI agents.
3. Agents retrieve company and prospect information using MCP tools.
4. The RAG pipeline retrieves relevant contextual information from the knowledge base.
5. The agents analyse and qualify prospects against the target criteria.
6. Structured research results are returned through the FastAPI backend and displayed on the frontend.

## Technology Stack

| Layer | Technologies |
|---|---|
| Programming Languages | Python, TypeScript |
| Frontend | React.js, TypeScript |
| Backend | FastAPI, REST APIs |
| LLM | Google Gemini |
| Agent Orchestration | LangGraph |
| LLM Framework | LangChain |
| Tool Integration | Model Context Protocol (MCP) |
| Knowledge Retrieval | RAG, Embeddings, Vector Search |

## What I Improved

### 1. Research Automation

Replaced repetitive manual research tasks with a coordinated multi-agent workflow that automates prospect discovery, research, qualification, and enrichment.

### 2. Context-Aware Generation

Implemented a RAG pipeline over 10,000+ knowledge chunks to provide relevant context to the LLM instead of relying entirely on its pretrained knowledge.

### 3. External Tool Integration

Integrated four MCP servers to enable agents to interact with external information sources, including web search, crawling, and SQL-based data retrieval.

### 4. Workflow Orchestration

Used LangGraph to coordinate four specialized AI agents and separate complex research tasks into manageable stages.

## Evaluation and Impact

The primary evaluation metric was research efficiency.

By comparing the automated workflow against manual lead research, ProspectPilot achieved a 60% reduction in research time.

The project demonstrates how agentic AI, knowledge retrieval, and external tool integration can work together to automate real-world business processes.

Additional evaluation opportunities include:

- Lead qualification accuracy
- Retrieval precision and recall
- Factual consistency
- Tool execution success rate
- End-to-end latency
- LLM token consumption and operational cost

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Google Gemini API key
- Required MCP server configurations

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt
```

Configure the required environment variables in a `.env` file.

```env
GOOGLE_API_KEY=your_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Future Improvements

- Automated LLM evaluation and regression testing
- Human-in-the-loop feedback
- Improved retrieval and reranking
- Feedback-driven lead qualification
- Agent execution tracing and observability
- Token usage and inference cost optimization
- CRM integrations


