import { Button, Stack, TextField } from "@mui/material";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query"; // Import manquant

export default function AjouterPublication() {
  const user = JSON.parse(localStorage.getItem("utilisateur"));

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();

  const useQuery = useQueryClient();

  // Configuration de la mutation avec React Query
  const mutation = useMutation({
    mutationFn: (pub) => {
      return axios.post("http://localhost:3000/publications", pub);
    },
    onError: (error) => {
      toast.error("Une erreur est survenue");
    },
    onSuccess: () => {
      useQuery.invalidateQueries("publications");
      toast.success("Publication ajoutée avec succès");
      reset(); // Réinitialiser le formulaire après une soumission réussie
    },
  });

  const onSubmit = (data) => {
    const publication = {
      ...data,
      idUtilisateur: user.id,
      datePublication: new Date(),
      likePublication: 0,
      auteur: user.nomUtilisateur,
    };
    mutation.mutate(publication); // Lancer la mutation
  };

  return (
    <Stack width={"60%"} margin={"auto"}>
      <h1>Ajouter une publication</h1>
      <form
        style={{
          marginTop: 4,
        }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <Stack gap={2}>
          {/* Champ de texte pour la publication */}
          <TextField
            id="filled-basic"
            label="Veuillez saisir votre publication"
            variant="outlined"
            fullWidth
            size="small"
            type="text"
            multiline
            rows={4}
            {...register("textePublication", {
              required: "Veuillez saisir un texte",
              minLength: {
                value: 10,
                message: "Veuillez saisir un texte de plus de 10 caractères",
              },
            })}
            error={!!errors.textePublication}
            helperText={errors.textePublication?.message}
          />

          {/* Champ pour l'URL de l'image */}
          <TextField
            id="filled-basic"
            label="Saisir l'url de votre image"
            variant="outlined"
            fullWidth
            size="small"
            type="text"
            {...register("imagePublication", {
              required: "Veuillez saisir une URL",
            })}
            error={!!errors.imagePublication}
            helperText={errors.imagePublication?.message}
          />

          {/* Bouton de soumission */}
          <Button
            variant="contained"
            type="submit"
            disabled={mutation.isLoading}
          >
            {mutation.isLoading ? "Publication en cours..." : "Publier"}
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}
