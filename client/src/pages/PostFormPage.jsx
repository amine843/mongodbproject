import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api.js";
import GlassLayout from "../layouts/GlassLayout.jsx";
import postImage from "../assets/174973-orange-tablet-propriete_des_materiaux-de_teintes_et_de_nuances-magenta-3840x2160.jpg";   // 👈

export default function PostFormPage() {
  // state + useEffect + handleSubmit

  return (
    <GlassLayout
      title={id ? "Edit post" : "Create new post"}
      subtitle="Share your thoughts with the world."
      image={postImage}   
    >
      {/* الفورم */}
    </GlassLayout>
  );
}
