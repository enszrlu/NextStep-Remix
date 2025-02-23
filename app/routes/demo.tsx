function DemoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Demo Page</h1>

      {/* Section with Dummy Text */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Introduction</h2>
        <p className="text-lg">
          This is a demo page showcasing various types of content. Below you will find lists, buttons, forms, and more.
        </p>
      </section>

      {/* List Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Sample List</h2>
        <ul className="list-disc pl-6">
          <li>Item 1</li>
          <li>Item 2</li>
          <li>Item 3</li>
          <li>Item 4</li>
        </ul>
      </section>

      {/* Button Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Sample Buttons</h2>
        <div className="space-x-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Button 1</button>
          <button className="bg-green-500 text-white px-4 py-2 rounded">Button 2</button>
          <button className="bg-red-500 text-white px-4 py-2 rounded">Button 3</button>
        </div>
      </section>

      {/* Form Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Sample Form</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-lg" htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              className="border border-gray-300 p-2 w-full"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-lg" htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              className="border border-gray-300 p-2 w-full"
              placeholder="Enter your email"
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Submit</button>
        </form>
      </section>

      {/* Additional Section */}
      <section className="mb-8" id="tour1-step9">
        <h2 className="text-3xl font-semibold mb-4">Conclusion</h2>
        <p className="text-lg">
          This demo page is designed to showcase various UI elements. You can replace this content with actual application data as needed.
        </p>
      </section>
    </div>
  );
}

export default DemoPage;