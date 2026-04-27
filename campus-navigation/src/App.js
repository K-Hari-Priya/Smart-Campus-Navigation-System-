import React, { useState, useEffect, useRef } from 'react';
import { Navigation, MapPin, Calendar, AlertCircle, Zap, Cloud, Sun, CloudRain, Settings, X, Plus, Trash2, Users, TrendingUp, Activity, BarChart3, Gauge, Brain } from 'lucide-react';
import './App.css';

const campusGraph = {
  nodes: {
    'main-gate': { 
      id: 'main-gate', 
      name: 'Main Gate', 
      x: 150, 
      y: 450, 
      type: 'entrance',
      info: 'Main entrance to the campus. Security checkpoint and visitor registration available 24/7.',
      facilities: ['Security', 'Parking', 'Information Desk']
    },
    'library': { 
      id: 'library', 
      name: 'Central Library', 
      x: 400, 
      y: 200, 
      type: 'building', 
      floors: 4,
      info: 'State-of-the-art library with 4 floors. Houses over 100,000 books and digital resources.',
      facilities: ['Study Rooms', 'Computer Lab', 'Cafeteria', 'WiFi']
    },
    'cafeteria': { 
      id: 'cafeteria', 
      name: 'Student Cafeteria', 
      x: 700, 
      y: 250, 
      type: 'food',
      info: 'Multi-cuisine cafeteria serving breakfast, lunch, and dinner. Seating capacity: 500 students.',
      facilities: ['Food Court', 'Coffee Shop', 'Outdoor Seating', 'ATM']
    },
    'lab-building': { 
      id: 'lab-building', 
      name: 'Lab Complex', 
      x: 550, 
      y: 500, 
      type: 'building', 
      floors: 3,
      info: 'Advanced laboratory complex with 3 floors. Includes Physics, Chemistry, Biology, and Computer labs.',
      facilities: ['Research Labs', 'Equipment Room', 'Project Space']
    },
    'sports': { 
      id: 'sports', 
      name: 'Sports Complex', 
      x: 900, 
      y: 450, 
      type: 'sports',
      info: 'Full-featured sports facility with indoor and outdoor courts. Open 6 AM - 10 PM.',
      facilities: ['Basketball Court', 'Tennis Court', 'Gym', 'Swimming Pool', 'Locker Rooms']
    },
    'auditorium': { 
      id: 'auditorium', 
      name: 'Main Auditorium', 
      x: 350, 
      y: 600, 
      type: 'building',
      info: 'Grand auditorium with seating for 1000 people. Equipped with modern audio-visual systems.',
      facilities: ['Main Hall', 'Green Room', 'Sound System', 'Air Conditioning']
    },
    'admin': { 
      id: 'admin', 
      name: 'Admin Block', 
      x: 800, 
      y: 150, 
      type: 'building', 
      floors: 2,
      info: 'Administrative headquarters. Houses all student services, admissions, and faculty offices.',
      facilities: ['Admissions Office', 'Accounts', 'Dean Office', 'Meeting Rooms']
    },
    'hostel-a': { 
      id: 'hostel-a', 
      name: 'Hostel A', 
      x: 200, 
      y: 700, 
      type: 'hostel',
      info: 'Student accommodation for 300 students. Includes common rooms, mess, and laundry facilities.',
      facilities: ['Mess Hall', 'Common Room', 'Laundry', 'WiFi', '24/7 Security']
    },
    'hostel-b': { 
      id: 'hostel-b', 
      name: 'Hostel B', 
      x: 850, 
      y: 650, 
      type: 'hostel',
      info: 'Modern hostel with capacity for 400 students. Newly renovated with all amenities.',
      facilities: ['Mess Hall', 'Study Rooms', 'Recreation Room', 'Gym', 'WiFi']
    },
    'plaza': { 
      id: 'plaza', 
      name: 'Central Plaza', 
      x: 550, 
      y: 350, 
      type: 'landmark',
      info: 'Heart of the campus. Popular gathering spot with seating areas, fountains, and green spaces.',
      facilities: ['Seating Areas', 'WiFi Zone', 'Event Space', 'Garden']
    }
  },
  edges: [
    { from: 'main-gate', to: 'library', distance: 250, stairs: 0, covered: true, scenic: 2 },
    { from: 'main-gate', to: 'plaza', distance: 320, stairs: 0, covered: false, scenic: 4 },
    { from: 'library', to: 'plaza', distance: 180, stairs: 5, covered: true, scenic: 3 },
    { from: 'plaza', to: 'cafeteria', distance: 150, stairs: 0, covered: false, scenic: 5 },
    { from: 'plaza', to: 'lab-building', distance: 170, stairs: 0, covered: true, scenic: 2 },
    { from: 'cafeteria', to: 'admin', distance: 200, stairs: 10, covered: false, scenic: 4 },
    { from: 'lab-building', to: 'auditorium', distance: 220, stairs: 3, covered: true, scenic: 2 },
    { from: 'lab-building', to: 'sports', distance: 320, stairs: 0, covered: false, scenic: 3 },
    { from: 'sports', to: 'hostel-b', distance: 200, stairs: 0, covered: false, scenic: 4 },
    { from: 'auditorium', to: 'hostel-a', distance: 180, stairs: 5, covered: true, scenic: 3 },
    { from: 'hostel-a', to: 'main-gate', distance: 280, stairs: 0, covered: false, scenic: 3 },
    { from: 'admin', to: 'sports', distance: 270, stairs: 0, covered: false, scenic: 5 },
    { from: 'cafeteria', to: 'sports', distance: 250, stairs: 0, covered: true, scenic: 3 },
    { from: 'plaza', to: 'admin', distance: 240, stairs: 8, covered: false, scenic: 4 },
    { from: 'library', to: 'cafeteria', distance: 310, stairs: 0, covered: false, scenic: 4 },
    { from: 'main-gate', to: 'auditorium', distance: 350, stairs: 0, covered: true, scenic: 3 }
  ]
};

export default function App() {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [preferences, setPreferences] = useState({
    avoidStairs: false,
    preferCovered: false,
    scenic: false,
    energyOptimized: false
  });
  const [weather, setWeather] = useState('sunny');
  const [timeOfDay, setTimeOfDay] = useState('morning');
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(0);
  const [blockedPaths, setBlockedPaths] = useState([]);
  const [events, setEvents] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [newBlock, setNewBlock] = useState({ from: '', to: '', reason: '' });
  const [newEvent, setNewEvent] = useState({ location: '', name: '', time: '' });
  const [friends, setFriends] = useState([]);
  const [showFriends, setShowFriends] = useState(false);
  const [newFriend, setNewFriend] = useState({ name: '', destination: '' });
  const [showAlgoViz, setShowAlgoViz] = useState(false);
  const [vizPath, setVizPath] = useState([]);
  const [vizStep, setVizStep] = useState(0);
  const [graphMetrics, setGraphMetrics] = useState(null);
  const [showMetrics, setShowMetrics] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showNodeInfo, setShowNodeInfo] = useState(false);
  const canvasRef = useRef(null);

  const calculateGraphMetrics = () => {
    const nodes = Object.keys(campusGraph.nodes);
    const edges = campusGraph.edges;
    
    // Calculate degree of each node
    const degrees = {};
    nodes.forEach(node => degrees[node] = 0);
    edges.forEach(edge => {
      degrees[edge.from]++;
      degrees[edge.to]++;
    });
    
    // Find articulation points (critical nodes)
    const articulationPoints = [];
    nodes.forEach(node => {
      const tempEdges = edges.filter(e => e.from !== node && e.to !== node);
      const visited = new Set();
      const dfs = (current) => {
        visited.add(current);
        const neighbors = tempEdges.filter(e => 
          (e.from === current || e.to === current) && 
          !visited.has(e.from === current ? e.to : e.from)
        );
        neighbors.forEach(n => dfs(n.from === current ? n.to : n.from));
      };
      
      const startNode = nodes.find(n => n !== node);
      if (startNode) dfs(startNode);
      if (visited.size < nodes.length - 1) articulationPoints.push(node);
    });
    
    // Calculate clustering coefficient
    const triangles = [];
    nodes.forEach(node => {
      const neighbors = edges
        .filter(e => e.from === node || e.to === node)
        .map(e => e.from === node ? e.to : e.from);
      
      for (let i = 0; i < neighbors.length; i++) {
        for (let j = i + 1; j < neighbors.length; j++) {
          if (edges.some(e => 
            (e.from === neighbors[i] && e.to === neighbors[j]) ||
            (e.from === neighbors[j] && e.to === neighbors[i])
          )) {
            triangles.push([node, neighbors[i], neighbors[j]]);
          }
        }
      }
    });
    
    // Calculate average path length
    let totalPathLength = 0;
    let pathCount = 0;
    nodes.forEach(n1 => {
      nodes.forEach(n2 => {
        if (n1 !== n2) {
          const paths = findParetoOptimalPaths(n1, n2);
          if (paths.length > 0) {
            totalPathLength += paths[0].path.length - 1;
            pathCount++;
          }
        }
      });
    });
    
    const avgPathLength = pathCount > 0 ? totalPathLength / pathCount : 0;
    
    // Graph density
    const maxEdges = (nodes.length * (nodes.length - 1)) / 2;
    const density = edges.length / maxEdges;
    
    setGraphMetrics({
      nodeCount: nodes.length,
      edgeCount: edges.length,
      avgDegree: (edges.length * 2 / nodes.length).toFixed(2),
      maxDegree: Math.max(...Object.values(degrees)),
      minDegree: Math.min(...Object.values(degrees)),
      density: (density * 100).toFixed(1),
      articulationPoints,
      triangles: triangles.length,
      avgPathLength: avgPathLength.toFixed(2),
      diameter: Math.max(...nodes.flatMap(n1 => 
        nodes.map(n2 => {
          if (n1 === n2) return 0;
          const paths = findParetoOptimalPaths(n1, n2);
          return paths.length > 0 ? paths[0].path.length - 1 : 0;
        })
      ))
    });
  };

  const getCongestionMultiplier = (edge, time) => {
    const congestionMap = {
      morning: { 'plaza': 1.5, 'cafeteria': 1.8, 'library': 1.3 },
      afternoon: { 'cafeteria': 2.0, 'plaza': 1.4, 'sports': 1.2 },
      evening: { 'hostel-a': 1.6, 'hostel-b': 1.6, 'cafeteria': 1.7 }
    };
    
    const nodeCongestion = congestionMap[time] || {};
    const fromCongestion = nodeCongestion[edge.from] || 1.0;
    const toCongestion = nodeCongestion[edge.to] || 1.0;
    return (fromCongestion + toCongestion) / 2;
  };

  const findParetoOptimalPaths = (start, end) => {
    if (!start || !end || start === end) return [];

    const adjacencyList = {};
    campusGraph.edges.forEach(edge => {
      if (!adjacencyList[edge.from]) adjacencyList[edge.from] = [];
      if (!adjacencyList[edge.to]) adjacencyList[edge.to] = [];
      
      const isBlocked = blockedPaths.some(
        bp => (bp.from === edge.from && bp.to === edge.to) || 
              (bp.from === edge.to && bp.to === edge.from)
      );
      
      if (!isBlocked) {
        adjacencyList[edge.from].push({ ...edge, node: edge.to });
        adjacencyList[edge.to].push({ ...edge, from: edge.to, to: edge.from, node: edge.from });
      }
    });

    const calculateObjectives = (path) => {
      let distance = 0;
      let stairs = 0;
      let coveredDistance = 0;
      let scenicScore = 0;
      let energy = 0;

      for (let i = 0; i < path.length - 1; i++) {
        const edge = campusGraph.edges.find(
          e => (e.from === path[i] && e.to === path[i + 1]) ||
               (e.to === path[i] && e.from === path[i + 1])
        );
        
        if (edge) {
          const congestion = getCongestionMultiplier(edge, timeOfDay);
          const weatherMultiplier = weather === 'rainy' && !edge.covered ? 1.3 : 1.0;
          
          distance += edge.distance * congestion * weatherMultiplier;
          stairs += edge.stairs;
          if (edge.covered) coveredDistance += edge.distance;
          scenicScore += edge.scenic;
          energy += edge.distance * 0.5 + edge.stairs * 3;
        }
      }

      return { distance, stairs, coveredDistance, scenicScore, energy };
    };

    const allPaths = [];
    const visited = new Set();
    
    const dfs = (current, target, path, depth) => {
      if (depth > 6) return;
      if (current === target) {
        allPaths.push([...path]);
        return;
      }
      
      visited.add(current);
      const neighbors = adjacencyList[current] || [];
      
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor.node)) {
          path.push(neighbor.node);
          dfs(neighbor.node, target, path, depth + 1);
          path.pop();
        }
      }
      visited.delete(current);
    };

    dfs(start, end, [start], 0);

    const pathsWithObjectives = allPaths.map(path => ({
      path,
      objectives: calculateObjectives(path)
    }));

    const paretoFront = [];
    
    for (const candidate of pathsWithObjectives) {
      let isDominated = false;
      
      for (const other of pathsWithObjectives) {
        if (candidate === other) continue;
        
        const betterDistance = other.objectives.distance <= candidate.objectives.distance;
        const betterStairs = preferences.avoidStairs ? 
          other.objectives.stairs <= candidate.objectives.stairs : true;
        const betterCovered = preferences.preferCovered ?
          other.objectives.coveredDistance >= candidate.objectives.coveredDistance : true;
        const betterScenic = preferences.scenic ?
          other.objectives.scenicScore >= candidate.objectives.scenicScore : true;
        const betterEnergy = preferences.energyOptimized ?
          other.objectives.energy <= candidate.objectives.energy : true;
        
        const strictlyBetter = 
          (other.objectives.distance < candidate.objectives.distance) ||
          (preferences.avoidStairs && other.objectives.stairs < candidate.objectives.stairs) ||
          (preferences.scenic && other.objectives.scenicScore > candidate.objectives.scenicScore);
        
        if (betterDistance && betterStairs && betterCovered && betterScenic && betterEnergy && strictlyBetter) {
          isDominated = true;
          break;
        }
      }
      
      if (!isDominated) {
        paretoFront.push(candidate);
      }
    }

    return paretoFront.slice(0, 3).map((route) => {
      let type = 'Balanced';
      if (paretoFront.length > 0) {
        if (route.objectives.distance === Math.min(...paretoFront.map(r => r.objectives.distance))) {
          type = 'Fastest';
        } else if (route.objectives.scenicScore === Math.max(...paretoFront.map(r => r.objectives.scenicScore))) {
          type = 'Scenic';
        } else if (route.objectives.stairs === Math.min(...paretoFront.map(r => r.objectives.stairs))) {
          type = 'Easy Walk';
        }
      }
      
      return { ...route, type };
    });
  };

  const visualizeAlgorithm = () => {
    if (!source || !destination) return;
    
    setShowAlgoViz(true);
    setVizStep(0);
    
    // A* Algorithm with step-by-step visualization
    const adjacencyList = {};
    campusGraph.edges.forEach(edge => {
      if (!adjacencyList[edge.from]) adjacencyList[edge.from] = [];
      if (!adjacencyList[edge.to]) adjacencyList[edge.to] = [];
      adjacencyList[edge.from].push({ node: edge.to, cost: edge.distance });
      adjacencyList[edge.to].push({ node: edge.from, cost: edge.distance });
    });
    
    // Heuristic function (Euclidean distance)
    const heuristic = (nodeId, goalId) => {
      const node = campusGraph.nodes[nodeId];
      const goal = campusGraph.nodes[goalId];
      return Math.sqrt(Math.pow(node.x - goal.x, 2) + Math.pow(node.y - goal.y, 2));
    };
    
    const openSet = [{ node: source, gScore: 0, fScore: heuristic(source, destination), path: [source] }];
    const closedSet = new Set();
    const steps = [[source]];
    
    while (openSet.length > 0) {
      // Sort by fScore and get node with lowest fScore
      openSet.sort((a, b) => a.fScore - b.fScore);
      const current = openSet.shift();
      
      if (current.node === destination) {
        setVizPath(steps);
        break;
      }
      
      closedSet.add(current.node);
      steps.push([...closedSet]);
      
      const neighbors = adjacencyList[current.node] || [];
      for (const neighbor of neighbors) {
        if (closedSet.has(neighbor.node)) continue;
        
        const gScore = current.gScore + neighbor.cost;
        const fScore = gScore + heuristic(neighbor.node, destination);
        
        const existingNode = openSet.find(n => n.node === neighbor.node);
        if (!existingNode || gScore < existingNode.gScore) {
          if (existingNode) {
            existingNode.gScore = gScore;
            existingNode.fScore = fScore;
            existingNode.path = [...current.path, neighbor.node];
          } else {
            openSet.push({
              node: neighbor.node,
              gScore,
              fScore,
              path: [...current.path, neighbor.node]
            });
          }
        }
      }
    }
  };

  useEffect(() => {
    if (showAlgoViz && vizPath.length > 0) {
      const timer = setTimeout(() => {
        if (vizStep < vizPath.length - 1) {
          setVizStep(vizStep + 1);
        } else {
          setTimeout(() => setShowAlgoViz(false), 2000);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [vizStep, showAlgoViz, vizPath]);

  const handleFindRoute = () => {
    const foundRoutes = findParetoOptimalPaths(source, destination);
    setRoutes(foundRoutes);
    setSelectedRoute(0);
    visualizeAlgorithm();
  };

  const handleAddFriend = () => {
    if (newFriend.name && newFriend.destination) {
      setFriends([...friends, { ...newFriend, id: Date.now() }]);
      setNewFriend({ name: '', destination: '' });
    }
  };

  const handleRemoveFriend = (id) => {
    setFriends(friends.filter(f => f.id !== id));
  };

  const findMeetingPoint = () => {
    if (!source || friends.length === 0) return null;
    
    const allDestinations = [source, ...friends.map(f => f.destination)];
    const meetingPoints = {};
    
    Object.keys(campusGraph.nodes).forEach(nodeId => {
      let totalDistance = 0;
      allDestinations.forEach(dest => {
        const paths = findParetoOptimalPaths(dest, nodeId);
        if (paths.length > 0) {
          totalDistance += paths[0].objectives.distance;
        }
      });
      meetingPoints[nodeId] = totalDistance;
    });
    
    const bestMeetingPoint = Object.keys(meetingPoints).reduce((a, b) => 
      meetingPoints[a] < meetingPoints[b] ? a : b
    );
    
    return bestMeetingPoint;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const handleCanvasClick = (event) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (event.clientX - rect.left) * scaleX;
      const y = (event.clientY - rect.top) * scaleY;
      const scale = canvas.width / 1000;
      
      // Check if click is near any node
      for (const node of Object.values(campusGraph.nodes)) {
        const nodeX = node.x * scale;
        const nodeY = node.y * scale;
        const distance = Math.sqrt(Math.pow(x - nodeX, 2) + Math.pow(y - nodeY, 2));
        
        if (distance < 15 * scale) {
          setSelectedNode(node);
          setShowNodeInfo(true);
          break;
        }
      }
    };
    
    canvas.addEventListener('click', handleCanvasClick);
    
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth - 32;
        canvas.height = 600;
        drawCanvas();
      }
    };
    
    const drawCanvas = () => {
      const scale = canvas.width / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw edges
      campusGraph.edges.forEach(edge => {
        const isBlocked = blockedPaths.some(
          bp => (bp.from === edge.from && bp.to === edge.to) || 
                (bp.from === edge.to && bp.to === edge.from)
        );
        
        const from = campusGraph.nodes[edge.from];
        const to = campusGraph.nodes[edge.to];
        
        ctx.beginPath();
        ctx.strokeStyle = isBlocked ? '#FCA5A5' : '#B8E0D2';
        ctx.lineWidth = 4 * scale;
        ctx.moveTo(from.x * scale, from.y * scale);
        ctx.lineTo(to.x * scale, to.y * scale);
        ctx.stroke();
      });
      
      // Draw visualization nodes
      if (showAlgoViz && vizPath.length > 0 && vizStep < vizPath.length) {
        vizPath[vizStep].forEach(nodeId => {
          const node = campusGraph.nodes[nodeId];
          if (node) {
            ctx.beginPath();
            ctx.arc(node.x * scale, node.y * scale, 18 * scale, 0, 2 * Math.PI);
            ctx.fillStyle = 'rgba(171, 71, 188, 0.4)';
            ctx.fill();
          }
        });
      }
      
      // Draw selected route
      if (routes.length > 0 && routes[selectedRoute]) {
        const route = routes[selectedRoute];
        
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#7E57C2');
        gradient.addColorStop(0.5, '#AB47BC');
        gradient.addColorStop(1, '#EC407A');
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 6 * scale;
        ctx.shadowColor = 'rgba(126, 87, 194, 0.5)';
        ctx.shadowBlur = 10 * scale;
        
        for (let i = 0; i < route.path.length - 1; i++) {
          const from = campusGraph.nodes[route.path[i]];
          const to = campusGraph.nodes[route.path[i + 1]];
          
          ctx.beginPath();
          ctx.moveTo(from.x * scale, from.y * scale);
          ctx.lineTo(to.x * scale, to.y * scale);
          ctx.stroke();
          
          // Draw arrow
          const angle = Math.atan2(to.y - from.y, to.x - from.x);
          const midX = (from.x + to.x) / 2 * scale;
          const midY = (from.y + to.y) / 2 * scale;
          
          ctx.save();
          ctx.translate(midX, midY);
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-15 * scale, -8 * scale);
          ctx.lineTo(-15 * scale, 8 * scale);
          ctx.closePath();
          ctx.fillStyle = '#7E57C2';
          ctx.shadowBlur = 0;
          ctx.fill();
          ctx.restore();
        }
        
        ctx.shadowBlur = 0;
      }
      
      // Draw friend routes
      friends.forEach((friend, idx) => {
        const friendRoutes = findParetoOptimalPaths(friend.destination, destination || source);
        if (friendRoutes.length > 0) {
          const friendRoute = friendRoutes[0];
          const colors = ['#26A69A', '#4DB6AC', '#00897B', '#00796B'];
          ctx.strokeStyle = colors[idx % colors.length];
          ctx.lineWidth = 3 * scale;
          ctx.setLineDash([5 * scale, 5 * scale]);
          
          for (let i = 0; i < friendRoute.path.length - 1; i++) {
            const from = campusGraph.nodes[friendRoute.path[i]];
            const to = campusGraph.nodes[friendRoute.path[i + 1]];
            
            ctx.beginPath();
            ctx.moveTo(from.x * scale, from.y * scale);
            ctx.lineTo(to.x * scale, to.y * scale);
            ctx.stroke();
          }
          
          ctx.setLineDash([]);
        }
      });
      
      // Draw meeting point
      const meetingPoint = findMeetingPoint();
      if (meetingPoint && friends.length > 0) {
        const node = campusGraph.nodes[meetingPoint];
        ctx.beginPath();
        ctx.arc(node.x * scale, node.y * scale, 15 * scale, 0, 2 * Math.PI);
        ctx.fillStyle = '#66BB6A';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4 * scale;
        ctx.stroke();
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${14 * scale}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText('★', node.x * scale, node.y * scale + 5 * scale);
      }
      
      // Draw nodes
      Object.values(campusGraph.nodes).forEach(node => {
        const hasEvent = events.some(e => e.location === node.id);
        
        ctx.beginPath();
        ctx.arc(node.x * scale, node.y * scale, 12 * scale, 0, 2 * Math.PI);
        
        if (hasEvent) {
          ctx.fillStyle = '#AB47BC';
        } else if (node.id === source) {
          ctx.fillStyle = '#EF5350';
        } else if (node.id === destination) {
          ctx.fillStyle = '#42A5F5';
        } else {
          ctx.fillStyle = '#D4E6F1';
        }
        
        ctx.fill();
        ctx.strokeStyle = '#42A5F5';
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        
        // Draw labels
        ctx.fillStyle = '#2C3E50';
        ctx.font = `bold ${12 * scale}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(node.name, node.x * scale, (node.y - 20) * scale);
      });
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    drawCanvas();
    
    return () => {
      canvas.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [source, destination, routes, selectedRoute, blockedPaths, events, weather, timeOfDay, friends, showAlgoViz, vizStep, vizPath]);

  const handleAddBlock = () => {
    if (newBlock.from && newBlock.to && newBlock.reason) {
      setBlockedPaths([...blockedPaths, { ...newBlock, id: Date.now() }]);
      setNewBlock({ from: '', to: '', reason: '' });
    }
  };

  const handleRemoveBlock = (id) => {
    setBlockedPaths(blockedPaths.filter(bp => bp.id !== id));
  };

  const handleAddEvent = () => {
    if (newEvent.location && newEvent.name && newEvent.time) {
      setEvents([...events, { ...newEvent, id: Date.now() }]);
      setNewEvent({ location: '', name: '', time: '' });
    }
  };

  const handleRemoveEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const meetingPoint = findMeetingPoint();

  return (
    <div className="app-container">
      <div className="max-width-container">
        <div className="header-card">
          <div className="header-content">
            <div className="header-left">
              <div className="header-icon">
                <Navigation className="icon-lg" />
              </div>
              <div>
                <h1 className="header-title">Smart Campus Navigator</h1>
                <p className="header-subtitle">AI-Powered Graph Algorithm Visualization & Multi-Objective Routing</p>
              </div>
            </div>
            <div className="header-buttons">
              <button onClick={() => { setShowMetrics(!showMetrics); calculateGraphMetrics(); }} className="btn-metrics">
                <BarChart3 className="icon-sm" />
                {showMetrics ? 'Hide Metrics' : 'Graph Metrics'}
              </button>
              <button onClick={() => setShowFriends(!showFriends)} className="btn-friends">
                <Users className="icon-sm" />
                {showFriends ? 'Hide Friends' : 'Walk with Friends'}
              </button>
              <button onClick={() => setShowAdmin(!showAdmin)} className="btn-admin">
                {showAdmin ? <X className="icon-sm" /> : <Settings className="icon-sm" />}
                {showAdmin ? 'Close Admin' : 'Admin Panel'}
              </button>
            </div>
          </div>
        </div>

        {showMetrics && graphMetrics && (
          <div className="metrics-dashboard">
            <div className="metrics-header">
              <Brain className="icon-lg" />
              <h2>Graph Theory Metrics Dashboard</h2>
              <p>Real-time algorithmic analysis of campus network topology</p>
            </div>
            
            <div className="metrics-grid">
              <div className="metric-card metric-coral">
                <div className="metric-icon"><Gauge /></div>
                <div className="metric-value">{graphMetrics.nodeCount}</div>
                <div className="metric-label">Vertices (Locations)</div>
              </div>
              
              <div className="metric-card metric-teal">
                <div className="metric-icon"><Activity /></div>
                <div className="metric-value">{graphMetrics.edgeCount}</div>
                <div className="metric-label">Edges (Paths)</div>
              </div>
              
              <div className="metric-card metric-orange">
                <div className="metric-icon"><TrendingUp /></div>
                <div className="metric-value">{graphMetrics.avgDegree}</div>
                <div className="metric-label">Avg Node Degree</div>
              </div>
              
              <div className="metric-card metric-mint">
                <div className="metric-icon"><BarChart3 /></div>
                <div className="metric-value">{graphMetrics.density}%</div>
                <div className="metric-label">Graph Density</div>
              </div>
              
              <div className="metric-card metric-peach">
                <div className="metric-value">{graphMetrics.diameter}</div>
                <div className="metric-label">Graph Diameter</div>
                <div className="metric-desc">Max shortest path length</div>
              </div>
              
              <div className="metric-card metric-lavender">
                <div className="metric-value">{graphMetrics.avgPathLength}</div>
                <div className="metric-label">Avg Path Length</div>
                <div className="metric-desc">Average hops between nodes</div>
              </div>
              
              <div className="metric-card metric-sky">
                <div className="metric-value">{graphMetrics.triangles}</div>
                <div className="metric-label">Triangles Found</div>
                <div className="metric-desc">3-cliques in graph</div>
              </div>
              
              <div className="metric-card metric-rose">
                <div className="metric-value">{graphMetrics.articulationPoints.length}</div>
                <div className="metric-label">Critical Nodes</div>
                <div className="metric-desc">Articulation points</div>
                {graphMetrics.articulationPoints.length > 0 && (
                  <div className="critical-nodes">
                    {graphMetrics.articulationPoints.map(ap => (
                      <span key={ap} className="critical-node-badge">
                        {campusGraph.nodes[ap]?.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div className="algorithm-info">
              <h3>🧮 Algorithms Used</h3>
              <div className="algo-list">
                <div className="algo-item">
                  <strong>A* Search Algorithm:</strong> Optimal pathfinding using heuristic-based search with f(n) = g(n) + h(n)
                </div>
                <div className="algo-item">
                  <strong>Pareto Optimization:</strong> Multi-objective pathfinding with non-dominated sorting
                </div>
                <div className="algo-item">
                  <strong>DFS (Depth-First Search):</strong> Path enumeration with backtracking
                </div>
                <div className="algo-item">
                  <strong>Articulation Point Detection:</strong> Finding critical nodes using DFS
                </div>
                <div className="algo-item">
                  <strong>Triangle Counting:</strong> Detecting 3-cliques for clustering coefficient
                </div>
              </div>
            </div>
          </div>
        )}

        {showAdmin ? (
          <div className="admin-grid">
            <div className="card">
              <h2 className="card-title-coral">
                <AlertCircle className="icon-md" />
                Block Paths
              </h2>
              
              <div className="form-group">
                <select value={newBlock.from} onChange={(e) => setNewBlock({...newBlock, from: e.target.value})} className="input-field">
                  <option value="">From Location</option>
                  {Object.values(campusGraph.nodes).map(node => (
                    <option key={node.id} value={node.id}>{node.name}</option>
                  ))}
                </select>
                
                <select value={newBlock.to} onChange={(e) => setNewBlock({...newBlock, to: e.target.value})} className="input-field">
                  <option value="">To Location</option>
                  {Object.values(campusGraph.nodes).map(node => (
                    <option key={node.id} value={node.id}>{node.name}</option>
                  ))}
                </select>
                
                <input type="text" placeholder="Reason (e.g., Construction, Flooding)" value={newBlock.reason} onChange={(e) => setNewBlock({...newBlock, reason: e.target.value})} className="input-field" />
                
                <button onClick={handleAddBlock} className="btn-danger">
                  <Plus className="icon-sm" />
                  Block Path
                </button>
              </div>
              
              <div className="list-container">
                {blockedPaths.map(block => (
                  <div key={block.id} className="list-item-danger">
                    <div>
                      <p className="list-item-title-danger">{campusGraph.nodes[block.from]?.name} → {campusGraph.nodes[block.to]?.name}</p>
                      <p className="list-item-subtitle-danger">{block.reason}</p>
                    </div>
                    <button onClick={() => handleRemoveBlock(block.id)} className="btn-icon-danger">
                      <Trash2 className="icon-sm" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="card-title-orange">
                <Calendar className="icon-md" />
                Campus Events
              </h2>
              
              <div className="form-group">
                <select value={newEvent.location} onChange={(e) => setNewEvent({...newEvent, location: e.target.value})} className="input-field">
                  <option value="">Event Location</option>
                  {Object.values(campusGraph.nodes).map(node => (
                    <option key={node.id} value={node.id}>{node.name}</option>
                  ))}
                </select>
                
                <input type="text" placeholder="Event Name" value={newEvent.name} onChange={(e) => setNewEvent({...newEvent, name: e.target.value})} className="input-field" />
                
                <input type="text" placeholder="Time (e.g., 10:00 AM - 2:00 PM)" value={newEvent.time} onChange={(e) => setNewEvent({...newEvent, time: e.target.value})} className="input-field" />
                
                <button onClick={handleAddEvent} className="btn-primary">
                  <Plus className="icon-sm" />
                  Add Event
                </button>
              </div>
              
              <div className="list-container">
                {events.map(event => (
                  <div key={event.id} className="list-item-warning">
                    <div>
                      <p className="list-item-title-warning">{event.name}</p>
                      <p className="list-item-subtitle-warning">{campusGraph.nodes[event.location]?.name} • {event.time}</p>
                    </div>
                    <button onClick={() => handleRemoveEvent(event.id)} className="btn-icon-warning">
                      <Trash2 className="icon-sm" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="main-grid">
            <div className="sidebar">
              <div className="card">
                <h2 className="card-title">
                  <MapPin className="icon-sm" />
                  Plan Your Route
                </h2>
                
                <div className="form-group">
                  <div>
                    <label className="input-label">From</label>
                    <select value={source} onChange={(e) => setSource(e.target.value)} className="input-field">
                      <option value="">Select starting point</option>
                      {Object.values(campusGraph.nodes).map(node => (
                        <option key={node.id} value={node.id}>{node.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="input-label">To</label>
                    <select value={destination} onChange={(e) => setDestination(e.target.value)} className="input-field">
                      <option value="">Select destination</option>
                      {Object.values(campusGraph.nodes).map(node => (
                        <option key={node.id} value={node.id}>{node.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <button onClick={handleFindRoute} disabled={!source || !destination} className="btn-primary-lg">
                    <TrendingUp className="icon-sm" />
                    Find Best Routes
                  </button>
                </div>
              </div>

              {showFriends && (
                <div className="card card-friends">
                  <h2 className="card-title-teal">
                    <Users className="icon-sm" />
                    Walk with Friends
                  </h2>
                  
                  <div className="form-group">
                    <input type="text" placeholder="Friend's Name" value={newFriend.name} onChange={(e) => setNewFriend({...newFriend, name: e.target.value})} className="input-field" />
                    
                    <select value={newFriend.destination} onChange={(e) => setNewFriend({...newFriend, destination: e.target.value})} className="input-field">
                      <option value="">Friend's Current Location</option>
                      {Object.values(campusGraph.nodes).map(node => (
                        <option key={node.id} value={node.id}>{node.name}</option>
                      ))}
                    </select>
                    
                    <button onClick={handleAddFriend} className="btn-success">
                      <Plus className="icon-sm" />
                      Add Friend
                    </button>
                  </div>
                  
                  {friends.length > 0 && (
                    <>
                      <div className="friend-list">
                        {friends.map(friend => (
                          <div key={friend.id} className="friend-item">
                            <div>
                              <p className="friend-name">{friend.name}</p>
                              <p className="friend-location">At: {campusGraph.nodes[friend.destination]?.name}</p>
                            </div>
                            <button onClick={() => handleRemoveFriend(friend.id)} className="btn-icon-success">
                              <X className="icon-sm" />
                            </button>
                          </div>
                        ))}
                      </div>
                      
                      {meetingPoint && (
                        <div className="meeting-point-card">
                          <h3>★ Best Meeting Point</h3>
                          <p className="meeting-location">{campusGraph.nodes[meetingPoint]?.name}</p>
                          <p className="meeting-description">Optimal location for all {friends.length + 1} people</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              <div className="card">
                <h2 className="card-title">Context</h2>
                
                <div className="form-group">
                  <div>
                    <label className="input-label">Weather</label>
                    <div className="weather-buttons">
                      <button onClick={() => setWeather('sunny')} className={weather === 'sunny' ? 'weather-btn weather-btn-sunny active' : 'weather-btn weather-btn-sunny'}>
                        <Sun className="icon-sm" />
                      </button>
                      <button onClick={() => setWeather('cloudy')} className={weather === 'cloudy' ? 'weather-btn weather-btn-cloudy active' : 'weather-btn weather-btn-cloudy'}>
                        <Cloud className="icon-sm" />
                      </button>
                      <button onClick={() => setWeather('rainy')} className={weather === 'rainy' ? 'weather-btn weather-btn-rainy active' : 'weather-btn weather-btn-rainy'}>
                        <CloudRain className="icon-sm" />
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="input-label">Time of Day</label>
                    <select value={timeOfDay} onChange={(e) => setTimeOfDay(e.target.value)} className="input-field">
                      <option value="morning">Morning (8-12)</option>
                      <option value="afternoon">Afternoon (12-5)</option>
                      <option value="evening">Evening (5-9)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="card-title">Preferences</h2>
                
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={preferences.avoidStairs} onChange={(e) => setPreferences({...preferences, avoidStairs: e.target.checked})} className="checkbox" />
                    <span>🚶 Avoid Stairs</span>
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={preferences.preferCovered} onChange={(e) => setPreferences({...preferences, preferCovered: e.target.checked})} className="checkbox" />
                    <span>☂️ Prefer Covered Paths</span>
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={preferences.scenic} onChange={(e) => setPreferences({...preferences, scenic: e.target.checked})} className="checkbox" />
                    <span>🌳 Scenic Route</span>
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={preferences.energyOptimized} onChange={(e) => setPreferences({...preferences, energyOptimized: e.target.checked})} className="checkbox" />
                    <span>⚡ Low Energy</span>
                  </label>
                </div>
              </div>

              {events.length > 0 && (
                <div className="card">
                  <h2 className="card-title-warning">
                    <Calendar className="icon-sm" />
                    Active Events
                  </h2>
                  <div className="event-list">
                    {events.map(event => (
                      <div key={event.id} className="event-item">
                        <p className="event-title">{event.name}</p>
                        <p className="event-subtitle">{campusGraph.nodes[event.location]?.name} • {event.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="main-content">
              <div className="card">
                <h2 className="card-title">
                  <Activity className="icon-sm" />
                  Campus Map
                  {showAlgoViz && <span className="viz-badge">🔍 A* Algorithm Active</span>}
                </h2>
                <div className="canvas-container">
                  <canvas ref={canvasRef} className="canvas" style={{ cursor: 'pointer' }} />
                </div>
                
                <div className="map-legend">
                  <div className="legend-item">
                    <div className="legend-color legend-source"></div>
                    <span>Your Location</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-destination"></div>
                    <span>Destination</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-route"></div>
                    <span>Your Route</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-friend"></div>
                    <span>Friend Routes</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-meeting"></div>
                    <span>Meeting Point</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-event"></div>
                    <span>Event</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color legend-blocked"></div>
                    <span>Blocked Path</span>
                  </div>
                </div>
                
                {blockedPaths.length > 0 && (
                  <div className="alert-danger">
                    <AlertCircle className="icon-sm" />
                    <span>{blockedPaths.length} path(s) currently blocked</span>
                  </div>
                )}
              </div>

              {showNodeInfo && selectedNode && (
                <div className="card node-info-card">
                  <div className="node-info-header">
                    <h2 className="card-title">
                      <MapPin className="icon-sm" />
                      {selectedNode.name}
                    </h2>
                    <button onClick={() => setShowNodeInfo(false)} className="btn-close">
                      <X className="icon-sm" />
                    </button>
                  </div>
                  
                  <div className="node-info-content">
                    <div className="node-info-section">
                      <h3>📍 Location Information</h3>
                      <p>{selectedNode.info}</p>
                    </div>
                    
                    {selectedNode.floors && (
                      <div className="node-info-badge">
                        <strong>🏢 Floors:</strong> {selectedNode.floors}
                      </div>
                    )}
                    
                    <div className="node-info-section">
                      <h3>🏷️ Type</h3>
                      <span className="type-badge">{selectedNode.type.toUpperCase()}</span>
                    </div>
                    
                    <div className="node-info-section">
                      <h3>✨ Facilities Available</h3>
                      <div className="facilities-grid">
                        {selectedNode.facilities.map((facility, idx) => (
                          <div key={idx} className="facility-tag">
                            {facility}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="node-actions">
                      <button 
                        onClick={() => { setSource(selectedNode.id); setShowNodeInfo(false); }} 
                        className="btn-node-action btn-from"
                      >
                        Set as Starting Point
                      </button>
                      <button 
                        onClick={() => { setDestination(selectedNode.id); setShowNodeInfo(false); }} 
                        className="btn-node-action btn-to"
                      >
                        Set as Destination
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {routes.length > 0 && (
                <div className="card">
                  <h2 className="card-title">Route Options</h2>
                  
                  <div className="route-list">
                    {routes.map((route, idx) => (
                      <div key={idx} onClick={() => setSelectedRoute(idx)} className={selectedRoute === idx ? 'route-card route-card-active' : 'route-card'}>
                        <div className="route-header">
                          <h3 className="route-title">{route.type}</h3>
                          <span className="route-badge">Route {idx + 1}</span>
                        </div>
                        
                        <div className="route-stats">
                          <div className="route-stat">
                            <Zap className="icon-sm" />
                            <span>{Math.round(route.objectives.distance)}m</span>
                          </div>
                          <div className="route-stat">
                            <span>🚶</span>
                            <span>{route.objectives.stairs} stairs</span>
                          </div>
                          <div className="route-stat">
                            <span>☂️</span>
                            <span>{Math.round(route.objectives.coveredDistance)}m covered</span>
                          </div>
                          <div className="route-stat">
                            <span>⚡</span>
                            <span>{Math.round(route.objectives.energy)} cal</span>
                          </div>
                        </div>
                        
                        <div className="route-path">
                          <p>Path: {route.path.map(nodeId => campusGraph.nodes[nodeId].name).join(' → ')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="route-analysis">
                    <h3>Route Analysis</h3>
                    <div className="analysis-text">
                      <p>✨ <strong>Multi-Objective Optimization:</strong> Routes calculated using Pareto optimization considering distance, accessibility, weather, and preferences.</p>
                      <p>🕐 <strong>Time-Aware:</strong> Congestion factors for {timeOfDay} time applied.</p>
                      <p>🌤️ <strong>Weather-Adjusted:</strong> {weather === 'rainy' ? 'Uncovered paths penalized due to rain' : weather === 'sunny' ? 'All paths optimized for sunny weather' : 'Standard routing for cloudy conditions'}.</p>
                      {friends.length > 0 && meetingPoint && (
                        <p>👥 <strong>Social Navigation:</strong> {friends.length} friend(s) added. Optimal meeting point calculated at {campusGraph.nodes[meetingPoint]?.name}.</p>
                      )}
                      <p>🧮 <strong>Algorithm:</strong> A* search with Euclidean heuristic for optimal pathfinding. DFS enumerates all paths for Pareto front calculation.</p>
                    </div>
                  </div>
                </div>
              )}

              {routes.length === 0 && source && destination && (
                <div className="card">
                  <div className="empty-state">
                    <MapPin className="icon-xl" />
                    <h3>Ready to Navigate</h3>
                    <p>Click "Find Best Routes" to discover optimal paths</p>
                  </div>
                </div>
              )}

              {!source && !destination && (
                <div className="card">
                  <div className="empty-state">
                    <Navigation className="icon-xl" />
                    <h3>Smart Campus Navigation</h3>
                    <p>Select your starting point and destination to begin</p>
                    <div className="features-grid">
                      <div className="feature-card feature-coral">
                        <h4>🎯 Multi-Objective Routing</h4>
                        <p>Pareto optimization for multiple optimal routes</p>
                      </div>
                      <div className="feature-card feature-orange">
                        <h4>🔍 A* Algorithm Viz</h4>
                        <p>Watch A* search find optimal paths in real-time</p>
                      </div>
                      <div className="feature-card feature-teal">
                        <h4>📊 Graph Metrics</h4>
                        <p>Real-time topology analysis and critical node detection</p>
                      </div>
                      <div className="feature-card feature-mint">
                        <h4>👥 Social Features</h4>
                        <p>Find optimal meeting points with friends</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}