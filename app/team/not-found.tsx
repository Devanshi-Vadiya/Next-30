import Link from "next/link";

export default function notFound(){
    return(
        <main>
            <h1>Employee Not found</h1>
            <Link href="/team">Back to team</Link>
        </main>
    )
}