import debounce from "lodash/debounce";
import { useReducer, useCallback, useEffect, useMemo } from "react";

function reducer(state: any, action: any) {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "START_FETCH":
      return { ...state, loading: true };
    case "START_FETCH_NEXT":
      return { ...state, loadingNext: true };
    case "FETCH_SUCCESS": {
      const { items, nextPage, term, page } = action.payload;
      const combined = [...state.options, ...items];
      // Deduplicate
      const unique = Array.from(
        new Map(combined.map((i) => [i.value, i])).values()
      );

      return {
        ...state,
        loading: false,
        options: unique,
        loadingNext: false,
        hasNextPage: !!nextPage,
        cacheMetadata: { ...state.cacheMetadata, [term]: page },
      };
    }
    default:
      return state;
  }
}

export function useInfiniteLoader(fetchData: any, initialOptions: any[]) {
  const [state, dispatch] = useReducer(reducer, {
    search: "",
    loading: false,
    hasNextPage: true,
    loadingNext: false,
    options: initialOptions,
    cacheMetadata: { "": 1 },
  });

  const debouncedFetch = useMemo(
    () =>
      debounce(async (s: string, p: number) => {
        dispatch({ type: "START_FETCH" });
        const res = await fetchData(s, p);
        dispatch({
          type: "FETCH_SUCCESS",
          payload: { ...res, term: s.toLowerCase(), page: p },
        });
      }, 500),
    [fetchData]
  );

  useEffect(() => {
    const s = state.search.toLowerCase();
    if (s && !state.cacheMetadata[s]) {
      debouncedFetch(s, 1);
    }
    return () => debouncedFetch.cancel();
  }, [state.search, debouncedFetch, state.cacheMetadata]);

  const loadMore = useCallback(async () => {
    if (state.loading || state.loadingNext || !state.hasNextPage) return;

    const s = state.search.toLowerCase();
    const currentPage = state.cacheMetadata[s] || 1;
    const nextPage = currentPage + 1;

    dispatch({ type: "START_FETCH_NEXT" });
    const res = await fetchData(s, nextPage);
    dispatch({
      type: "FETCH_SUCCESS",
      payload: { ...res, term: s, page: nextPage },
    });
  }, [fetchData, state]);

  const filteredOptions = useMemo(() => {
    const s = state.search.toLowerCase();
    if (!s) return state.options;
    return state.options.filter((o: any) => o.label.toLowerCase().includes(s));
  }, [state.options, state.search]);

  return { state, filteredOptions, dispatch, loadMore };
}
