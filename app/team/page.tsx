import { team } from "@/data/team";
import Link from "next/link";
export default function teamPage() {
    return (
      <main>
        <h1> Our team</h1>
        {team.map((employee) => (
          <div key={employee.slug}>
            <h2>{employee.name}</h2>
            <h2>{employee.role}</h2>
            <h2>{employee.department}</h2>
            <Link href={`/team/${employee.slug}`}> View Profile </Link>
          </div>
        ))}
      </main>
    );
}
