import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "./components/ui/theme-provider.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import OnePost from "./AppComponents/posts/OnePost.tsx";
import MainLayout from "./AppComponents/MainLayout.tsx";
import HomePage from "./Pages/HomePage.tsx";
import { Toaster } from "./components/ui/toast.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/:id",
        element: <OnePost />,
      },
    ],
  },
]);
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </ThemeProvider>,
);
