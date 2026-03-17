import "./tailwind.css";
const Main = () => {
  return <div>Main</div>;
};

export function App() {
  return (
    <div className={"overflow-hidden h-full w-full"}>
      <Main />
    </div>
  );
}
