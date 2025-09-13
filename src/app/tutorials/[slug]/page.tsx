import { tutorials } from "@/lib/tutorials";
import { notFound } from "next/navigation";
import { TutorialView } from "@/components/tutorial-view";

type TutorialPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return tutorials.map((tutorial) => ({
    slug: tutorial.slug,
  }));
}

export default function TutorialPage({ params }: TutorialPageProps) {
  const tutorial = tutorials.find((t) => t.slug === params.slug);

  if (!tutorial) {
    notFound();
  }

  return <TutorialView tutorial={tutorial} />;
}
