/* What You're Aiming For
Title: Implementing Dijkstra's Algorithm in JavaScript

The objective of this task is to implement Dijkstra's algorithm in JavaScript to find the shortest path in a weighted graph. By completing this task, you will gain practical experience in implementing a fundamental graph algorithm and understanding its application in solving real-world problems.

NB: You have to make some research to get a deeper idea if needed to solve the task


Instructions
Implement Dijkstra's Algorithm:

Write a JavaScript function named dijkstra that takes the following parameters:
graph: An object representing the weighted graph. Each key represents a vertex, and the corresponding value is an array of adjacent vertices with their respective weights. For example:
const graph = {
   'A': { 'B': 4, 'C': 2 },

   'B': { 'A': 4, 'C': 5, 'D': 10 },

   'C': { 'A': 2, 'B': 5, 'D': 3 },

   'D': { 'B': 10, 'C': 3 }

};

 

start: The starting vertex from which to find the shortest paths.
 
The function should return an object representing the shortest distances from the starting vertex to all other vertices. The keys of the object will be the vertices, and the corresponding values will be the shortest distances. For example, calling dijkstra(graph, 'A') should return:
{

   'A': 0,

   'B': 4,

   'C': 2,

   'D': 5

}

 */



// Dijkstra's Algorithm Implementation in JavaScript
function dijkstra(graph, start) {
    let distances = {};
    let visited = {};

    // Step 1: initialize all distances as infinity
    for (let node in graph) {
        distances[node] = Infinity;
    }
    distances[start] = 0;

    // Step 2: loop through all nodes
    for (let i = 0; i < Object.keys(graph).length; i++) {
        
        let minNode = null;

        // find the unvisited node with smallest distance
        for (let node in graph) {
            if (!visited[node]) {
                if (minNode === null || distances[node] < distances[minNode]) {
                    minNode = node;
                }
            }
        }

        // if no node found, break
        if (minNode === null) break;

        let neighbors = graph[minNode];

        // Step 3: relax edges
        for (let neighbor in neighbors) {
            let newDist = distances[minNode] + neighbors[neighbor];

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
            }
        }

        // mark as visited
        visited[minNode] = true;
    }

    return distances;
}


// use the function with the provided graph
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};


console.log(dijkstra(graph, 'A'));