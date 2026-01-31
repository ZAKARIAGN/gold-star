export const HandleErr = (err, setErr) => {
  if (err.response && err.response.data) {
    let errorJsonString = err.response.data.replace(
      /^\/\/ routes\/api\.php\r\n/,
      ""
    );
    let errorData;
    try {
      errorData = JSON.parse(errorJsonString);
    } catch (parseErr) {
      console.error("Error JSON parse error:", parseErr);
      setErr({ general: "Something went wrong" });
      return;
    }

    console.log("Parsed error data:", errorData);

    if (errorData.errors) {
      console.log("Setting errors from response:", errorData.errors);
      setErr(errorData.errors);
    } else if (errorData.message) {
      setErr({ general: errorData.message });
    } else {
      setErr({ general: "Something went wrong" });
    }
  } else {
    setErr({ general: "Network error or server unavailable" });
  }
};
