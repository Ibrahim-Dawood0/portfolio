import React from "react";
import { BlogClient } from "./BlogClient";

export const metadata = {
  title: "Engineering Blog · Ibrahim Dawood",
  description:
    "Deep-dive technical articles on Flutter, Clean Architecture, BLoC state management, offline caching, and 60 FPS mobile performance.",
};

export default function BlogPage() {
  return <BlogClient />;
}
