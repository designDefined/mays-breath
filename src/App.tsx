import { Modal } from "./components/Modal/Modal";
import { Overlay } from "./components/Overlay/Overlay";
import { Title } from "./components/Title/Title";
import { useOverlay } from "./hooks/overlay/useOverlay";

function App() {
  const { overlay, open } = useOverlay();

  return (
    <>
      <main className="home-page" aria-label="SVG circle test">
        <Title />
        <button onClick={open}>열기</button>
      </main>
      {overlay(
        <Overlay>
          <Modal>모달</Modal>
        </Overlay>,
      )}
    </>
  );
}

export default App;
