import React from "react";
import { Avatar, Box, Stack, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export default function CartePub({ publication }) {
  const queryClient = useQueryClient(); // Renommé ici
  const mutation = useMutation({
    mutationFn: (id) => {
      return axios.delete(`http://localhost:3000/publications/${id}`);
    },
    onError: () => {
      toast.error("Une erreur est survenue");
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["publications"]); // Utilisation correcte
      toast.success("Publication supprimée avec succès");
    },
  });

  const supprimerPublication = (id) => {
    mutation.mutate(id);
  };

  return (
    <Box
      key={publication.id}
      width={"100%"}
      bgcolor={"#fff"}
      borderRadius={4}
      marginBottom={3}
      padding={2}
    >
      <Stack direction={"row"} alignItems={"center"} gap={2}>
        <Avatar src={publication.photoUtilisateur} />
        <Typography>{publication.auteur}</Typography>
        <IconButton
          aria-label="delete"
          onClick={() => supprimerPublication(publication.id)}
        >
          <DeleteIcon />
        </IconButton>
      </Stack>
      <Typography marginTop={2}>{publication.textePublication}</Typography>
      {publication.imagePublication && (
        <img
          src={publication.imagePublication}
          style={{
            width: "100%",
            borderRadius: 18,
            marginTop: 50,
          }}
          alt="Publication"
        />
      )}
    </Box>
  );
}
