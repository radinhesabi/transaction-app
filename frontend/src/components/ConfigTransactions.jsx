import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { ConfigContext } from "../pages/TransactionsList";
import Dropdown from "./Dropdown";
import { useContext, useEffect, useMemo, useState } from "react";

function ConfigTransactions() {
  const { searchParams, setSearchParams } = useContext(ConfigContext);

  const [dropDownArrSortBy, dropDownArrSortMethod] = useMemo(() => {
    const dropDownArrSortBy = [
      {
        value: "Price",
        event: () => {
          setSearchParams(
            (prev) => {
              const params = new URLSearchParams(prev);
              params.set("by", "price");
              return params;
            },
            { replace: true },
          );
        },
      },
      {
        value: "Date",
        event: () => {
          setSearchParams(
            (prev) => {
              const params = new URLSearchParams(prev);
              params.set("by", "date");
              return params;
            },
            { replace: true },
          );
        },
      },
    ];
    const dropDownArrSortMethod = [
      {
        value: "asc",
        event: () => {
          setSearchParams(
            (prev) => {
              const params = new URLSearchParams(prev);
              params.set("sort", "asc");
              return params;
            },
            { replace: true },
          );
        },
      },
      {
        value: "desc",
        event: () => {
          setSearchParams(
            (prev) => {
              const params = new URLSearchParams(prev);
              params.set("sort", "desc");
              return params;
            },
            { replace: true },
          );
        },
      },
    ];
    return [dropDownArrSortBy, dropDownArrSortMethod];
  }, [searchParams.toString()]);

  return (
    <>
      <SearchId />
      <div className="flexUp">
        <Dropdown arrOpts={dropDownArrSortBy} title="Sort by" />
        <Dropdown arrOpts={dropDownArrSortMethod} title="Sort method" />
      </div>
    </>
  );
}

export default ConfigTransactions;

function SearchId() {
  const [searchValue, setSearchValue] = useState("");
  const { setSearchParams } = useContext(ConfigContext);

  useEffect(() => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        if (!searchValue.trim()) {
          params.delete("id");
          return params;
        } else {
          params.set("id", searchValue);
        }

        return params;
      },
      { replace: true },
    );
  }, [searchValue]);
  return (
    <div className="searchBar">
      <input
        type="text"
        className="input-search"
        placeholder="search..."
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
      />
      <MagnifyingGlassIcon
        style={{
          width: "1.5rem",
          color: "#a0a0a0c4",
          position: "relative",
          right: 30,
          top: 24,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
