import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import { Box, Typography } from "@mui/material";
import AjouterPublication from "./Components/AjouterPublication";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CartePub from "./CartePub";

export default function Dashboard() {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!localStorage.getItem("utilisateur")) {
      navigate("/Connexion");
    }
  }, [navigate]);

  const {
    data: publications,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["publications"],
    queryFn: () =>
      axios.get("http://localhost:3000/publications").then((res) => res.data),
  });

  if (isLoading) return <Typography>Chargement en cours...</Typography>;
  if (isError)
    return <Typography>Une erreur est survenue : {error.message}</Typography>;

  const pubTrier = publications.sort(
    (a, b) => new Date(b.datePublication) - new Date(a.datePublication)
  );

  return (
    <Box bgcolor="#eef4ff">
      <Navbar />
      <AjouterPublication />
      <Box width="60%" margin="auto" marginTop={4}>
        {publications &&
          pubTrier.map((publication) => (
            <CartePub key={publication.id} publication={publication} />
          ))}
      </Box>
    </Box>
  );
}
