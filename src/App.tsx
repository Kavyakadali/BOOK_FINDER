import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BookFinder from "./pages/BookFinder";

const client = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={client}>
      <BookFinder />
    </QueryClientProvider>
  );
}

export default App;
