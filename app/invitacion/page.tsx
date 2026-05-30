import React from "react";
import Invitacion90 from "../../components/Invitacion90";

export const metadata = {
  title: "Invitación - 90 años Juana Silva Olvera",
  description: "Invitación formal a la ceremonia y recepción del 90.º aniversario.",
};

export default function InvitacionPage() {
  return <Invitacion90 nombre="Estimado/a Sr./Sra. Pérez" fotoSrc="/juana-portrait.svg" />;
}
