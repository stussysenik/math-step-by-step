"""HTTP front for the deterministic step engine."""

from __future__ import annotations

from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from corpus import get_problem, load_problems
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


@app.get("/problems")
def problems_route() -> dict:
    return {"items": load_problems()}


@app.get("/problems/{problem_id}")
def problem_route(problem_id: str) -> dict:
    item = get_problem(problem_id)
    if item is None:
        raise HTTPException(status_code=404, detail="unknown problem")
    return item
