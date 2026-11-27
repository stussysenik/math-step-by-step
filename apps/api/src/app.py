"""HTTP front for the deterministic step engine."""

from __future__ import annotations

from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from engine import ENGINE_VERSION, solve

app = FastAPI(title="math-step-by-step", version=ENGINE_VERSION)

# Local development only; tighten origins before any hosted deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


class SolveRequest(BaseModel):
    problem: str = Field(min_length=1)
    mode: Literal["clearest", "fastest"] = "clearest"


@app.get("/health")
def health() -> dict:
    return {"ok": True, "engine_version": ENGINE_VERSION}


@app.post("/solve")
def solve_route(request: SolveRequest) -> dict:
    return solve(request.problem, request.mode)
