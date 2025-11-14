export interface QAItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const qaData: QAItem[] = [
  {
    id: 1,
    question: "What is TypeScript and why should I use it?",
    answer: "TypeScript is a strongly typed superset of JavaScript that compiles to plain JavaScript. It adds optional static typing, classes, and interfaces to JavaScript, helping developers catch errors early during development. TypeScript improves code quality, enhances IDE support with better autocomplete and refactoring tools, makes large codebases more maintainable, and provides excellent documentation through type definitions. It's particularly valuable in enterprise applications and large-scale projects where type safety and maintainability are crucial.",
    category: "Technology"
  },
  {
    id: 2,
    question: "How does React's component lifecycle work?",
    answer: "React components go through three main phases: Mounting (component is created and inserted into the DOM), Updating (component re-renders due to changes in props or state), and Unmounting (component is removed from the DOM). With modern React hooks, useEffect manages side effects across these phases. The effect runs after render, and cleanup functions run before the component unmounts or before the effect runs again. Understanding this lifecycle is essential for managing data fetching, subscriptions, timers, and other side effects properly.",
    category: "React"
  },
  {
    id: 3,
    question: "What are the key principles of responsive web design?",
    answer: "Responsive web design ensures websites work well across all devices and screen sizes. The key principles include: using fluid grids with percentage-based widths instead of fixed pixels, implementing flexible images that scale within their containers, utilizing CSS media queries to apply different styles based on device characteristics, adopting a mobile-first approach where you design for smaller screens first then enhance for larger displays, ensuring touch-friendly interactive elements with adequate spacing, and maintaining readable typography that adjusts to screen size. This approach provides optimal viewing and interaction experience across desktop, tablet, and mobile devices.",
    category: "Design"
  },
  {
    id: 4,
    question: "What is the difference between SQL and NoSQL databases?",
    answer: "SQL databases are relational, using structured tables with predefined schemas, supporting complex queries with JOIN operations, and ensuring ACID compliance for data integrity. They're ideal for applications requiring complex relationships and transactions, like financial systems. NoSQL databases are non-relational, offering flexible schemas that can store unstructured data in various formats (document, key-value, graph, column-family). They excel at horizontal scaling and handling large volumes of rapidly changing data. NoSQL is preferred for real-time applications, content management systems, and big data analytics where flexibility and scalability are priorities over strict consistency.",
    category: "Database"
  },
  {
    id: 5,
    question: "How can I optimize web application performance?",
    answer: "Web application performance optimization involves multiple strategies: minimize bundle sizes by code splitting and tree shaking, implement lazy loading for images and components, leverage browser caching with appropriate cache headers, optimize images through compression and modern formats like WebP, reduce HTTP requests by combining files and using sprites, implement server-side rendering or static site generation where appropriate, use Content Delivery Networks (CDNs) to serve assets from locations closer to users, minimize JavaScript execution time by deferring non-critical scripts, and regularly monitor performance using tools like Lighthouse, WebPageTest, and browser DevTools to identify and address bottlenecks.",
    category: "Performance"
  }
];
