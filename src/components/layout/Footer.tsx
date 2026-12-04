"use cache";

export async function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full px-6 py-10 text-sm text-stone">
      <p>&copy; {year} Art of Essence. All rights reserved.</p>
    </footer>
  );
}
