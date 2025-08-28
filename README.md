CampusFriends

CampusFriends is a full-stack TypeScript application that enhances a campus mapping tool with social and navigation features. Designed for students, it allows users to manage friends, track walking paths between classes, and see when friends will be nearby—all in real time.

Features

Shortest Path Computation: Utilizes Dijkstra’s algorithm to calculate the shortest walking paths between classes.

Efficient Friend Detection: Integrates optimized tree-based spatial search to quickly find nearby friends.

Interactive Map: Visualizes paths, friends’ locations, and nearest meeting points directly on the frontend map.

Friend Management: Users can add or remove friends and view dynamic updates of friends’ paths.

RESTful API: Backend endpoints handle friend management and path queries with robust testing.

Tech Stack

Frontend: React, TypeScript, interactive map components

Backend: Node.js, Express, TypeScript, Dijkstra’s algorithm for pathfinding, tree-based spatial search

Data Handling: Efficient graph algorithms to compute distances and detect nearby friends

Description

CampusFriends combines efficient backend algorithms with a user-friendly frontend interface, creating a seamless experience for campus navigation and social interaction. Students can plan optimal walking routes, coordinate with friends, and interact with the map in real time—making it a practical and engaging tool for campus life.

Getting Started

Clone the repository:

git clone https://github.com/yourusername/CampusFriends.git


Install dependencies:

cd CampusFriends
npm install


Run the development server:

npm run dev

Future Improvements

Real-time updates for friends’ locations using WebSockets

Mobile-friendly responsive design

Enhanced route suggestions based on class schedules
