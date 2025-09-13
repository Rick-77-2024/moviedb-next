
import Search from "@/components/search/Search";

type SearchPageProps = { searchParams?: Promise<Record<string, string | string[] | undefined>> };

export default async function SearchPage(props: SearchPageProps) {
    const searchParams = props.searchParams ? await props.searchParams : {};
    const query = typeof searchParams.query === "string" ? searchParams.query : "";
    const page = typeof searchParams.page === "string" ? Number(searchParams.page) : 1;
    return <Search query={query} page={page} />;
}
