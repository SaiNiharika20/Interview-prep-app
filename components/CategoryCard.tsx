import Link from "next/link";

type Props = {
  title: string;
  description: string;
};

export default function CategoryCard({
  title,
  description,
}: Props) {

  const routeMap: Record<string, string> = {
    DSA: "/dsa",
    DBMS: "/dbms",
    "Operating System": "/os",
    "Computer Networks": "/cn",
    Java: "/java",
    "Mock Interview": "/mock-interview",
    Notes: "/notes",
  };

  return (
    <Link href={routeMap[title]}>

      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">

        <h2 className="text-2xl font-bold text-blue-600">
          {title}
        </h2>

        <p className="mt-3 text-gray-600">
          {description}
        </p>

      </div>

    </Link>
  );
}