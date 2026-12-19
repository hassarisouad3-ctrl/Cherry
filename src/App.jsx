import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/config";
import { setUser, clearUser } from "./redux/userSlice";
import Inscription from "./pages/Inscription";
import Accueil from "./pages/Accueil";

function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(
          setUser({
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || "Cherry User",
            email: firebaseUser.email,
          })
        );
      } else {
        dispatch(clearUser());
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [dispatch]);
  if (loading) {
    return (
      <div className="loading-page">
        <h2>Loading Cherry... 🍒</h2>
      </div>
    );
  }
  return (
    <Routes>
      <Route path="/" element={ <Navigate to={user ? "/accueil" : "/auth"} replace /> }/>
      <Route path="/auth" element={user ? <Navigate to="/accueil" replace /> : <Inscription />}/>
      <Route path="/accueil" element={ user ? <Accueil /> : <Navigate to="/auth" replace /> }/>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default App;
