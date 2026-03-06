// Mock data for the Instagram clone

export const currentUser = {
  id: "user1",
  username: "your_username",
  name: "Your Name",
  avatar: "https://images.unsplash.com/photo-1660152988640-99bcdecf2bc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzI3ODA3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bio: "Living my best life 🌟",
  website: "www.yourwebsite.com",
  followers: 1543,
  following: 892,
  posts: 247,
};

export const users = [
  {
    id: "user2",
    username: "alex_travels",
    name: "Alex Rodriguez",
    avatar: "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NzI3MzM2NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    followers: 12500,
    following: 543,
    posts: 189,
  },
  {
    id: "user3",
    username: "foodie_life",
    name: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1669743267803-03f1de4b89ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3MjcxMTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    followers: 8932,
    following: 421,
    posts: 312,
  },
  {
    id: "user4",
    username: "nature_lover",
    name: "Mike Thompson",
    avatar: "https://images.unsplash.com/photo-1686644639739-9e22b9d49b1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBtb3VudGFpbnMlMjBoaWtpbmd8ZW58MXx8fHwxNzcyODA5ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    followers: 23400,
    following: 789,
    posts: 456,
  },
  {
    id: "user5",
    username: "fit_journey",
    name: "Emma Wilson",
    avatar: "https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NzI3NjA0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    followers: 15678,
    following: 234,
    posts: 523,
  },
  {
    id: "user6",
    username: "coffee_daily",
    name: "James Park",
    avatar: "https://images.unsplash.com/photo-1687748025388-ce0e6e900805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjYWZlJTIwYWVzdGhldGljfGVufDF8fHx8MTc3Mjc1MTU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    followers: 5432,
    following: 678,
    posts: 134,
  },
];

export const stories = [
  {
    id: "s1",
    userId: currentUser.id,
    username: currentUser.username,
    avatar: currentUser.avatar,
    isYours: true,
    seen: false,
    images: [currentUser.avatar],
  },
  {
    id: "s2",
    userId: "user2",
    username: "alex_travels",
    avatar: users[0].avatar,
    seen: false,
    images: [
      "https://images.unsplash.com/photo-1688048481392-c425462ac4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NzI3MzA1NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "s3",
    userId: "user3",
    username: "foodie_life",
    avatar: users[1].avatar,
    seen: true,
    images: [
      "https://images.unsplash.com/photo-1771069838532-0b72cd163ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGJha2VyeXxlbnwxfHx8fDE3NzI3Mjg1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "s4",
    userId: "user4",
    username: "nature_lover",
    avatar: users[2].avatar,
    seen: false,
    images: [
      "https://images.unsplash.com/photo-1686644639739-9e22b9d49b1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBtb3VudGFpbnMlMjBoaWtpbmd8ZW58MXx8fHwxNzcyODA5ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
  {
    id: "s5",
    userId: "user5",
    username: "fit_journey",
    avatar: users[3].avatar,
    seen: false,
    images: [
      "https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NzI3NjA0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
  },
];

export const posts = [
  {
    id: "p1",
    userId: "user2",
    username: "alex_travels",
    userAvatar: users[0].avatar,
    images: [
      "https://images.unsplash.com/photo-1688048481392-c425462ac4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NzI3MzA1NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1598087216773-d02ad98034f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBwaG90b2dyYXBoeSUyMHVyYmFufGVufDF8fHx8MTc3Mjc5ODUyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    likes: 1243,
    caption: "Amazing sunset views from the city rooftop! 🌆 #travel #cityscape",
    location: "New York, USA",
    timeAgo: "2 HOURS AGO",
    comments: [
      { id: "c1", username: "foodie_life", text: "Wow! This is incredible 😍", likes: 12 },
      { id: "c2", username: "nature_lover", text: "Great shot!", likes: 5 },
    ],
  },
  {
    id: "p2",
    userId: "user3",
    username: "foodie_life",
    userAvatar: users[1].avatar,
    images: [
      "https://images.unsplash.com/photo-1669743267803-03f1de4b89ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3MjcxMTg4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1771069838532-0b72cd163ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGJha2VyeXxlbnwxfHx8fDE3NzI3Mjg1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    likes: 892,
    caption: "Best brunch spot in town! Can't get enough of these flavors 😋",
    location: "Café Moderne, Paris",
    timeAgo: "5 HOURS AGO",
    comments: [
      { id: "c3", username: "alex_travels", text: "Looks delicious! 🤤", likes: 8 },
    ],
  },
  {
    id: "p3",
    userId: "user4",
    username: "nature_lover",
    userAvatar: users[2].avatar,
    images: [
      "https://images.unsplash.com/photo-1686644639739-9e22b9d49b1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBtb3VudGFpbnMlMjBoaWtpbmd8ZW58MXx8fHwxNzcyODA5ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    likes: 2156,
    caption: "Mountain therapy 🏔️ There's nothing like fresh air and breathtaking views!",
    location: "Swiss Alps",
    timeAgo: "8 HOURS AGO",
    comments: [
      { id: "c4", username: "fit_journey", text: "Need to go there!", likes: 15 },
      { id: "c5", username: "alex_travels", text: "Adding to my bucket list", likes: 7 },
    ],
  },
  {
    id: "p4",
    userId: "user6",
    username: "coffee_daily",
    userAvatar: users[4].avatar,
    images: [
      "https://images.unsplash.com/photo-1687748025388-ce0e6e900805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjYWZlJTIwYWVzdGhldGljfGVufDF8fHx8MTc3Mjc1MTU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    likes: 567,
    caption: "Monday mornings made better with a perfect latte ☕️",
    location: "Local Coffee Shop",
    timeAgo: "1 DAY AGO",
    comments: [],
  },
  {
    id: "p5",
    userId: "user5",
    username: "fit_journey",
    userAvatar: users[3].avatar,
    images: [
      "https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NzI3NjA0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1635545999375-057ee4013deb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMHdlbGxuZXNzfGVufDF8fHx8MTc3MjczMDkwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    likes: 1432,
    caption: "Day 30 of my fitness challenge! Feeling stronger every day 💪 #FitnessGoals",
    location: "Home Gym",
    timeAgo: "2 DAYS AGO",
    comments: [
      { id: "c6", username: "alex_travels", text: "You're crushing it! 💪", likes: 20 },
    ],
  },
];

export const exploreImages = [
  "https://images.unsplash.com/photo-1705254613735-1abb457f8a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjcxNzEyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1618908623278-dfcf55e6f687?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzI3MzkxMjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1669278340111-93766d4c5be4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXRzJTIwZG9nJTIwY3V0ZXxlbnwxfHx8fDE3NzI4MTAwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NzI3MTA5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1714412192114-61dca8f15f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHRyb3BpY2FsJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzcyNzQwMzUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1637489415491-f9622f751216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlJTIwd2hpdGV8ZW58MXx8fHwxNzcyNzY5MDkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1658124974726-d96bc44783cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlJTIwbGFwdG9wfGVufDF8fHx8MTc3Mjc4OTYxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1657738780312-de4d57f827a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaCUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzI3ODQzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1598087216773-d02ad98034f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBwaG90b2dyYXBoeSUyMHVyYmFufGVufDF8fHx8MTc3Mjc5ODUyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];

export const messages = [
  {
    id: "m1",
    userId: "user2",
    username: "alex_travels",
    avatar: users[0].avatar,
    lastMessage: "Hey! Check out my latest post",
    timestamp: "2h",
    unread: true,
  },
  {
    id: "m2",
    userId: "user3",
    username: "foodie_life",
    avatar: users[1].avatar,
    lastMessage: "Thanks for the like! 😊",
    timestamp: "5h",
    unread: false,
  },
  {
    id: "m3",
    userId: "user4",
    username: "nature_lover",
    avatar: users[2].avatar,
    lastMessage: "You should come hiking with us!",
    timestamp: "1d",
    unread: false,
  },
  {
    id: "m4",
    userId: "user5",
    username: "fit_journey",
    avatar: users[3].avatar,
    lastMessage: "Great workout today!",
    timestamp: "2d",
    unread: false,
  },
];

export const notifications = [
  {
    id: "n1",
    type: "like",
    username: "alex_travels",
    avatar: users[0].avatar,
    action: "liked your post",
    timestamp: "5m",
    postImage: posts[0].images[0],
  },
  {
    id: "n2",
    type: "follow",
    username: "foodie_life",
    avatar: users[1].avatar,
    action: "started following you",
    timestamp: "1h",
  },
  {
    id: "n3",
    type: "comment",
    username: "nature_lover",
    avatar: users[2].avatar,
    action: "commented: Amazing shot! 🔥",
    timestamp: "3h",
    postImage: posts[2].images[0],
  },
  {
    id: "n4",
    type: "like",
    username: "fit_journey",
    avatar: users[3].avatar,
    action: "liked your comment",
    timestamp: "6h",
  },
];
