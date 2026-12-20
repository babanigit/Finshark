import {
  useState,
  ChangeEvent,
  SyntheticEvent,
  useEffect,
  FormEvent,
} from "react";
import { CompanySearch } from "../../company";
import { searchCompanies } from "../../api";
import Search from "../../components/Search/Search";
import ListPortfolio from "../../components/Portfolio/ListPortfolio/ListPortfolio";
import CardList from "../../components/CardList/CardList";
import { PortfolioGet } from "../../Models/Portfolio";
import {
  portfolioAddAPI,
  portfolioDeleteAPI,
  portfolioGetAPI,
} from "../../Services/PortfolioService";
import { toast } from "react-toastify";

const SearchPage = () => {
  const [search, setSearch] = useState<string>("");
  const [portfolioValues, setPortfolioValues] = useState<PortfolioGet[] | null>(
    [],
  );
  const [searchResult, setSearchResult] = useState<CompanySearch[]>([]);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    getPortfolio();
  }, []);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const getPortfolio = () => {
    portfolioGetAPI()
      .then((res) => {
        if (res?.data) {
          setPortfolioValues(res?.data);
        }
      })
      .catch((e) => {
        console.error("error in getPortfolio ,: ", e);
        setPortfolioValues(null);
      });
  };

  const onPortfolioCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const stockValue = form.elements[0] as HTMLInputElement; // Access the first input element
    portfolioAddAPI(stockValue.value)
      .then((res) => {
        if (res) {
          toast.success("Stock added to portfolio!");
          getPortfolio();
        }
      })
      .catch((e) => {
        console.error("error in onPortfolioCreate ,: ", e);
        toast.warning("Could not add stock to portfolio :- ", e);
      });
  };

  const onPortfolioDelete = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const stockValue = form.elements[0] as HTMLInputElement; // Access the first input element

    portfolioDeleteAPI(stockValue.value).then((res) => {
      if (res?.status == 200) {
        toast.success("Stock deleted from portfolio!");
        getPortfolio();
      }
    });
  };

  const onSearchSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (!search.trim()) {
      setSearchResult([]);
      return;
    }
    setServerError(null);
    try {
      const result = await searchCompanies(search.trim());
      setSearchResult(result.data);
      if (!result.data.length) setServerError("No companies found.");
    } catch (error) {
      setSearchResult([]);
      setServerError(error instanceof Error ? error.message : "Unable to load search results.");
    }
  };
  return (
    <main className="page-wrap search-page">
      <Search
        onSearchSubmit={onSearchSubmit}
        search={search}
        handleSearchChange={handleSearchChange}
      />
      <CardList
        searchResults={searchResult}
        search={search}
        onPortfolioCreate={onPortfolioCreate}
      />
      {serverError && <p className="empty-state" role="status">{serverError}</p>}
      <ListPortfolio
        portfolioValues={portfolioValues ?? []}
        onPortfolioDelete={onPortfolioDelete}
      />

    </main>
  );
};

export default SearchPage;
