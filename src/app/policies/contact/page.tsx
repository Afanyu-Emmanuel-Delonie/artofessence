import { contactInfo } from "@/data/footer";

export default function ContactInformationPage() {
  return (
    <main className="page-px py-20">
      <h1 className="font-serif text-3xl mb-8">Contact Information</h1>
      <ul className="flex flex-col gap-3 font-sans text-sm text-stone">
        <li>WhatsApp: {contactInfo.whatsapp}</li>
        <li>Email: {contactInfo.email}</li>
        <li>Address: {contactInfo.address}</li>
      </ul>
    </main>
  );
}
