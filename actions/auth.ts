"use server";

export async function registerAction(
  prevState: {
    success: boolean;
    error: string;
  } | null,
  formData: FormData,
) {
  console.log("Você clicou");
  const email = formData.get("email") as string;
  console.log(email);

  return { success: true, error: "" };
}
