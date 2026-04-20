# Dijkstra's Algorithm
This repository contains a JavaScript project that demonstrates the implementation of Dijkstra's Algorithm for finding the shortest paths in a weighted graph.

## Project Overview
The main solution is implemented in app.js and includes the following:

## Dijkstra's Algorithm
dijkstra(graph, start) — finds the shortest paths from a starting vertex to all other vertices in a weighted graph using a greedy approach.
The algorithm initializes all distances as infinity, sets the start vertex to 0, then repeatedly selects the unvisited node with the smallest distance and updates its neighbors.
Graph is represented as an adjacency list where each vertex maps to an object containing adjacent vertices and their weights.

## How to Run
Install Node.js if it is not already installed.
Open a terminal in this project folder.
Run:
```
node app.js
```

## Example Usage
```javascript
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

console.log(dijkstra(graph, 'A'));
// Output: { 'A': 0, 'B': 4, 'C': 2, 'D': 5 }
```

## Notes
The project demonstrates the implementation of a fundamental graph algorithm using a greedy approach.
The algorithm correctly handles edge relaxation and the selection of minimum distance nodes.
Time complexity is O(V²) where V is the number of vertices.
app.js contains a clean, modular implementation that can be extended for additional features such as pathfinding and priority queue optimization.
