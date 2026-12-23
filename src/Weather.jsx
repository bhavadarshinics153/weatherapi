
import { useState } from "react"
import axios from "axios"

function Weather() {

    const [city, setcity] = useState("")
    const [weather, setweather] = useState("")
    const [temp, settemp] = useState("")
    const [desc, setdesc] = useState("")
    const [loading, setloading] = useState(false)
    const [error, seterror] = useState("")

    function handleCity(evt) {
        setcity(evt.target.value)
    }

    function getWeather() {

        if (city.trim() === "") {
            seterror("Please enter your city name!")
            return
        }

        setloading(true)
        seterror("")

        var wdata = axios(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=bf5d7d02b3c4ce27f7728c267ed1b65d`
        )

        wdata.then(function (msg) {
            console.log(msg.data)

            setweather(msg.data.weather[0].main)
            settemp(msg.data.main.temp)
            setdesc(msg.data.weather[0].description)

        }).catch(function () {
            seterror("City not found! Please try again.")
        }).finally(function () {
            setloading(false)
        })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-300 to-indigo-400 flex items-center justify-center p-4 sm:p-8">

            <div className="w-full max-w-3xl bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-sky-500 text-white p-7 sm:p-10 text-center">

                    <div className="text-6xl mb-3 animate-bounce">🌤️</div>

                    <h1 className="text-3xl sm:text-4xl font-bold">
                        Weather Report
                    </h1>

                    <p className="mt-3 text-blue-100 text-sm sm:text-base">
                        I can give you a weather report about your city!
                    </p>

                </div>

                {/* Search */}
                <div className="p-5 sm:p-8">

                    <div className="flex flex-col sm:flex-row gap-3">

                        <input
                            type="text"
                            value={city}
                            onChange={handleCity}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") getWeather()
                            }}
                            placeholder="📍 Enter your city name"
                            className="flex-1 min-w-0 border-2 border-blue-200 rounded-xl p-4 outline-none focus:border-blue-500 transition"
                        />

                        <button
                            onClick={getWeather}
                            disabled={loading}
                            className="bg-blue-700 hover:bg-blue-900 disabled:opacity-50 text-white font-semibold px-7 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
                        >
                            {loading ? "Loading..." : "🔍 Get Report"}
                        </button>

                    </div>

                    {error && (
                        <p className="text-red-500 mt-3 font-medium">
                            {error}
                        </p>
                    )}

                    {/* Weather Details */}
                    <div className="mt-7 bg-gradient-to-br from-blue-50 to-sky-100 rounded-2xl p-5 sm:p-8">

                        {weather ? (

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">

                                <div className="text-center">
                                    <div className="text-8xl animate-pulse">
                                        🌥️
                                    </div>
                                    <h2 className="text-2xl font-bold text-blue-900 mt-3">
                                        {city}
                                    </h2>
                                </div>

                                <div className="space-y-5">

                                    <div className="flex items-center gap-4">
                                        <span className="text-3xl">☁️</span>
                                        <div>
                                            <p className="text-gray-500 text-sm">Weather</p>
                                            <h2 className="text-xl font-bold text-blue-900">
                                                {weather}
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="text-3xl">🌡️</span>
                                        <div>
                                            <p className="text-gray-500 text-sm">Temperature</p>
                                            <h2 className="text-xl font-bold text-blue-900">
                                                {temp} °C
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="text-3xl">💨</span>
                                        <div>
                                            <p className="text-gray-500 text-sm">Description</p>
                                            <h2 className="text-lg font-bold text-blue-900 capitalize">
                                                {desc}
                                            </h2>
                                        </div>
                                    </div>

                                </div>

                            </div>

                        ) : (

                            <div className="text-center py-10">
                                <div className="text-6xl mb-4">🌎</div>
                                <h2 className="text-xl font-bold text-blue-900">
                                    Explore the Weather!
                                </h2>
                                <p className="text-gray-500 mt-2">
                                    Enter your city and discover its weather.
                                </p>
                            </div>

                        )}

                    </div>

                </div>

                {/* Footer */}
                <div className="text-center text-gray-500 text-sm pb-5">
                    Made with ❤️ using React & OpenWeather API
                </div>

            </div>

        </div>
    )
}

export default Weather
