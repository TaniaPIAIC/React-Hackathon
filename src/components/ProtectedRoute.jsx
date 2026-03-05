// import { Navigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { supabase } from "../services/supabaseClient";

// export default function ProtectedRoute({ children }) {
//   const [loading, setLoading] = useState(true);
//   const [session, setSession] = useState(null);

//   useEffect(() => {
//     checkSession();
//   }, []);

//   async function checkSession() {
//     const { data } = await supabase.auth.getSession();
//     setSession(data.session);
//     setLoading(false);
//   }

//   if (loading) return <h3>Loading....</h3>;

//   if (!session) return <Navigate to="/" />;

//   return children;
// }
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
  }, []);

  if (loading) return <h3>Loading...</h3>;
  if (!session) return <Navigate to="/" />;
  return children;
}