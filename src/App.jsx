import GameComponent from "./components/GameComponent";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <GameComponent width={900} height={700} />
    </div>
  );
}

export default App;
