// src/components/AlertCard.jsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function AlertCard({ type = "success", title, message, onAction }) {
  const isSuccess = type === "success";

  return (
    <Card
      className={`w-full max-w-sm mx-auto shadow-lg rounded-2xl ${
        isSuccess ? "border-green-300" : "border-red-300"
      }`}
    >
      <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-6">
        {isSuccess ? (
          <CheckCircle2 className="w-16 h-16 text-green-500" />
        ) : (
          <AlertCircle className="w-16 h-16 text-red-500" />
        )}

        <h2
          className={`text-xl font-bold ${
            isSuccess ? "text-green-600" : "text-red-600"
          }`}
        >
          {title}
        </h2>

        <p className="text-gray-600 text-sm">{message}</p>

        <Button
          className={`w-full rounded-xl ${
            isSuccess
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          }`}
          onClick={onAction}
        >
          {isSuccess ? "Done" : "Take Action"}
        </Button>
      </CardContent>
    </Card>
  );
}
