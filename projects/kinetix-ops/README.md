# KINETIX Ops — Enterprise Freight & Logistics Command Center

Live Demo: https://kinetix-ops.vercel.app

## Overview
A multi-view enterprise logistics operations dashboard inspired by Flexport's control tower. Built to demonstrate dense data tables, real-time filtering, stateful modal workflows, and client-side CSV export without external table dependencies.

## Key Features
- **Multi-View Navigation:** Dedicated views for Overview, Active Shipments (16 records), Global Trade Corridors, Verified Carriers, Fleet Analytics, and Enterprise SLA FAQ backed by the History API.
- **Telemetry Inspector:** Click any shipment row to inspect IoT sensor temperature, milestone progress, and advance checkpoints interactively.
- **Dispatch Workflow & CSV Export:** Create new shipments via the dispatch modal or export the active manifest to CSV.

## Roadmap / Next Steps
- Connect shipment updates to a WebSocket / Server-Sent Events feed for multi-operator sync.
- Add Mapbox GL corridor polylines with live vessel AIS coordinates.
