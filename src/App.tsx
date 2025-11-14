import Calendar from './components/Calendar';

const App = () => {
  const exampleDate1 = new Date(2022, 9, 3);
  const exampleDate2 = new Date(2020, 2, 23);

  return (
    <div className="min-h-screen p-8 flex flex-col items-center bg-[#1e1e1e]">
      <header className="text-center mb-12">
        <h1 className="text-3xl mb-2 text-[#d4d4d4]">React Calendar Component</h1>
        <p className="text-base text-[#9a9a9a] font-light">
          A reusable calendar component for React applications
        </p>
      </header>

      <main className="flex flex-col gap-12 w-full max-w-6xl items-center">
        <section className="flex flex-col items-center gap-4">
          <h2 className="text-xl text-[#d4d4d4] font-medium m-0">Example 1: October 2022</h2>
          <Calendar date={exampleDate1} />
        </section>

        <section className="flex flex-col items-center gap-4">
          <h2 className="text-xl text-[#d4d4d4] font-medium m-0">Example 2: March 2020</h2>
          <Calendar date={exampleDate2} />
        </section>

        <section className="flex flex-col items-center gap-4">
          <h2 className="text-xl text-[#d4d4d4] font-medium m-0">Current Date</h2>
          <Calendar date={new Date()} />
        </section>
      </main>
    </div>
  );
};

export default App;
