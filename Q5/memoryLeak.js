//Issue:1
// Backend: Express server
const activeConnections = new Map();

app.get("/api/stream-data", (req, res) => {
  const userId = req.user.id;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const intervalId = setInterval(() => {
    res.write(`data: ${JSON.stringify({ time: new Date() })}\n\n`);
  }, 1000);

  activeConnections.set(userId, { res, intervalId });
});

app.post("/api/logout", (req, res) => {
  // User logs out
  // Clean up the active connection
  const connection = activeConnections.get(userId);
  if (connection) {
    clearInterval(connection.intervalId);
    connection.res.end(); // close SSE stream
    activeConnections.delete(userId);
  }

  res.json({ success: true });
});
// Solutions
// 1) Memory leak location?
// The memory leak occurs in the `/api/stream-data` endpoint where active connections are stored in the `activeConnections`
// map without being removed when the user disconnects or logs out.

//2 )How to properly clean up?
// To properly clean up and prevent memory leaks, we should listen for the 'close' event on the response object to detect
// when the client disconnects. Additionally, we should remove the connection from the `activeConnections` map and clear
// the interval when the user logs out.

//3) What happens when clients disconnect abruptly?
// When clients disconnect abruptly, the server may not be aware of the disconnection, leading to orphaned connections
// remaining in the `activeConnections` map. This can cause memory leaks as these connections continue to consume resources
// without being cleaned up.

// Issue:2
function UserDashboard({ userId }) {
  const [userData, setUserData] = useState({});
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    fetchUserData();
    fetchOrders();
  }, [userData, orders]);
  
  const fetchUserData = async () => {
    const response = await fetch(`/api/users/${userId}`);
    const data = await response.json();
    setUserData(data);
  };
  
  const fetchOrders = async () => {
    const response = await fetch(`/api/orders?userId=${userId}`);
    const data = await response.json();
    setOrders(data);
  };
  
  return (
    <div>
      <h1>{userData.name}</h1>
      <OrderList orders={orders} />
    </div>
  );
}
// Solutions
//1) Why infinite loop?
// The infinite loop occurs because the `useEffect` hook has `userData` and `orders` as dependencies.
// Whenever `userData` or `orders` state is updated, the effect runs again, causing continuous re-fetching
// 2) Fix the dependency array issue?
// To fix the infinite loop, we should change the dependency array of the `useEffect` hook to an empty array `[]`.
// This way, the effect will only run once when the component mounts, preventing continuous re-fetching.
// 3) Proper way to structure this component?
// The proper way to structure this component is to use separate `useEffect` hooks for fetching user data and orders,
// each with an empty dependency array. This ensures that each fetch operation runs only once when the component mounts.

// Issue 3: Slow API Response