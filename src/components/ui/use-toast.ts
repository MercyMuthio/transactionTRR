import { toast as sonnerToast } from "sonner"

export function toast({ title, description, variant }: { title: string; description?: string; variant?: "default" | "destructive" }) {
  sonnerToast(title, {
    description,
    className: variant === "destructive" ? "bg-red-600 text-white rounded-xl shadow-lg" : "",
  })
}
