import { team } from "@/data/team";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams(){
    return team.map((employee)=>({
      slug: employee.slug,
    }));
}

export default async function ProfilePage({
  params,  
}:{
  params: Promise <{slug:string}>;
}) {
  const {slug} = await params;

  const employee = team.find((person)=>person.slug ===slug);

  if(!employee){
    notFound();
  }
  return(
    <main>
      <h1>{employee.name}</h1>
      <h2>{employee.role}</h2>
      <p>Department: {employee.department}</p>
      <p>{employee.bio}</p>
      <Link href="/team">Back to team</Link>
    </main>
  );
}