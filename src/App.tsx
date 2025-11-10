import { Routes, Route } from "react-router-dom";
import RootLayout from "./_root/RootLayout";
import { Home, NewNote, NoteView } from "./_root/pages";
const App = () => {
  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/new" element={<NewNote />} />
          <Route path="/note/:id" element={<NoteView />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
