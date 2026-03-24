import axios, { Axios, AxiosError } from "axios";

const localURL = "http://localhost:8080/api";

const getConversionExchange = async (
  from: string,
  to: string,
  amount: number,
) => {
  try {
    const response = await axios.get(
      `${localURL}/convert?from=${from}&to=${to}&amount=${amount}`,
    );

    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error("GET conversionExchange failed: ", error);
    } else {
      console.error(error);
    }
  }
};

export { getConversionExchange };
