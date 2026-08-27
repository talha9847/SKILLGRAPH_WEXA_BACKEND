# SkillGraph

## Overview

## Problem

## Why a Graph Database?

## Architecture

Frontend
↓
Express API
↓
CognoDB
↓
Graph

## Data Model

Developer
│
├── HAS_SKILL → Skill
│
└── BUILT → Project
│
├── USES_SKILL → Skill
│
└── USES_TECH → Technology

Skill
│
├── PREREQUISITE_FOR → Skill
├── RELATED_TO → Skill
└── USED_WITH → Technology

## Cypher Queries

## Setup

## Environment Variables

## Running Locally

## Screenshots

## Demo

## Architecture Decisions
