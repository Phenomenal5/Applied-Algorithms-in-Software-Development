# Dijkstra's Algorithm Implementation in JavaScript

## 📋 Overview

This project implements **Dijkstra's Algorithm**, a fundamental graph algorithm used to find the shortest path between nodes in a weighted graph. This is a practical implementation in JavaScript that demonstrates the algorithm's core concepts and real-world applications.

## 🎯 Objective

The goal of this project is to:
- Implement Dijkstra's algorithm from scratch in JavaScript
- Find the shortest distances from a starting vertex to all other vertices
- Understand graph representations and pathfinding algorithms
- Apply these concepts to solve real-world problems

## 📚 What is Dijkstra's Algorithm?

Dijkstra's algorithm is a **greedy algorithm** that solves the single-source shortest path problem for a graph with non-negative edge weights. It was conceived by computer scientist Edsger W. Dijkstra in 1956.

### Key Characteristics:
- **Greedy Approach**: Always selects the unvisited node with the smallest known distance
- **Non-negative Weights**: Works only with graphs that have non-negative edge weights
- **Single-Source**: Finds shortest paths from one source vertex to all others
- **Optimal Substructure**: The shortest path between two nodes contains other shortest paths within it

## 🔧 How It Works

The algorithm follows these steps:

1. **Initialize Distances**: Set the starting vertex distance to 0 and all others to infinity
2. **Select Minimum**: Choose the unvisited node with the smallest distance
3. **Relax Edges**: Update distances to neighbors if a shorter path is found
4. **Mark Visited**: Mark the current node as visited
5. **Repeat**: Continue until all nodes are visited

### Algorithm Steps in Detail:

```javascript
function dijkstra(graph, start) {
    // 1. Initialize distances
    let distances = {};
    let visited = {};
    
    for (let node in graph) {
        distances[node] = Infinity;
    }
    distances[start] = 0;
    
    // 2. Process each node
    for (let i = 0; i < Object.keys(graph).length; i++) {
        // Find unvisited node with minimum distance
        let minNode = null;
        for (let node in graph) {
            if (!visited[node] && 
                (minNode === null || distances[node] < distances[minNode])) {
                minNode = node;
            }
        }
        
        if (minNode === null) break;
        
        // 3. Relax edges to neighbors
        let neighbors = graph[minNode];
        for (let neighbor in neighbors) {
            let newDist = distances[minNode] + neighbors[neighbor];
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
            }
        }
        
        // 4. Mark as visited
        visited[minNode] = true;
    }
    
    return distances;
}
```

## 📊 Graph Representation

The graph is represented as an **adjacency list** using JavaScript objects:

```javascript
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};
```

- **Keys**: Represent vertices (A, B, C, D)
- **Values**: Objects containing adjacent vertices and their weights
- **Weights**: Represent the cost/distance between connected vertices

### Visualization:

```
    A ---4--- B
    |         |
    2 5       10
    |    \    |
    C ----3-- D
```

## 💻 Usage

### Running the Algorithm

```javascript
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

const result = dijkstra(graph, 'A');
console.log(result);
```

### Expected Output:

```javascript
{
    'A': 0,
    'B': 4,
    'C': 2,
    'D': 5
}
```

### Explanation:
- **A → A**: 0 (starting point)
- **A → B**: 4 (direct path: A → B)
- **A → C**: 2 (direct path: A → C)
- **A → D**: 5 (optimal path: A → C → D with cost 2 + 3 = 5)

## 🚀 Running the Code

1. Ensure you have Node.js installed
2. Navigate to the project directory
3. Run the script:

```bash
node app.js
```

## ⏱️ Complexity Analysis

### Time Complexity
- **O(V²)** where V is the number of vertices
- With a priority queue (min-heap): **O((V + E) log V)**
- Current implementation uses a simple selection approach

### Space Complexity
- **O(V)** for storing distances and visited nodes
- **O(V + E)** for the graph representation

## 📋 Code Walkthrough

### Phase 1: Initialization
```javascript
let distances = {};
let visited = {};

for (let node in graph) {
    distances[node] = Infinity;
}
distances[start] = 0;
```
Sets up the initial state with all distances as infinity except the starting node.

### Phase 2: Main Loop
```javascript
for (let i = 0; i < Object.keys(graph).length; i++) {
    // Find minimum unvisited node
    let minNode = null;
    for (let node in graph) {
        if (!visited[node]) {
            if (minNode === null || distances[node] < distances[minNode]) {
                minNode = node;
            }
        }
    }
```
Iterates through all nodes, selecting the one with minimum distance that hasn't been visited.

### Phase 3: Edge Relaxation
```javascript
let neighbors = graph[minNode];
for (let neighbor in neighbors) {
    let newDist = distances[minNode] + neighbors[neighbor];
    if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
    }
}
```
Updates distances to neighboring nodes if a shorter path is found.

## 🎓 Learning Outcomes

By completing this project, you will understand:
- ✅ Graph data structures and representations
- ✅ Greedy algorithm design principles
- ✅ Shortest path algorithms
- ✅ Algorithm optimization and complexity analysis
- ✅ Practical problem-solving using algorithms

## 🌍 Real-World Applications

Dijkstra's algorithm is used in:
- **GPS & Navigation**: Finding shortest routes (Google Maps, Waze)
- **Network Routing**: IP routing protocols (OSPF)
- **Game Development**: AI pathfinding for NPCs
- **Robotics**: Motion planning and obstacle avoidance
- **Telecommunications**: Finding optimal connection paths
- **Social Networks**: Relationship analysis and recommendations

## 📝 Limitations

1. **Non-negative Weights Only**: Cannot handle negative edge weights
2. **Single Source**: Finds paths from one source to all vertices
3. **Time Complexity**: O(V²) can be slow for very large graphs

## ✨ Optimizations

For improved performance, consider:
- Using a **Min-Heap/Priority Queue** to reduce time complexity to O((V + E) log V)
- **Binary Search Tree** for faster minimum node selection
- **Fibonacci Heap** for theoretical O(E + V log V) complexity

## 📚 References

- [Dijkstra's Algorithm - Wikipedia](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)
- [Introduction to Algorithms](https://mitpress.mit.edu/9780262033848/introduction-to-algorithms/) by Cormen, Leiserson, Rivest, and Stein
- [GeeksforGeeks - Dijkstra's Algorithm](https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/)

## 🤝 Contributing

Feel free to enhance this implementation with:
- Priority queue optimization
- Pathfinding (not just distances)
- Additional test cases
- Performance benchmarks
- Visualization tools

## 📄 License

This project is open source and available under the MIT License.

---

**Created as part of GoMyCode Software Engineering Checkpoint** | April 2026
