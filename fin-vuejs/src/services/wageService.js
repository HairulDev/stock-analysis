import axios from "axios"

export const getPredictedWage = async (province = "", page = 1, limit = 10) => {
    try {
        const url = new URL("http://localhost:9000/predict-wage")
        if (province) url.searchParams.append("province", province)
        url.searchParams.append("page", page)
        url.searchParams.append("limit", limit)

        const { data } = await axios.get(url.toString())
        return data
    } catch (error) {
        console.error("Error fetching predicted wage:", error)
        throw error
    }
}
