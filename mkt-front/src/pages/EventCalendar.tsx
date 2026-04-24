import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Star, Timer } from "lucide-react";
import "react-calendar/dist/Calendar.css";
import { getApiFestivalBasedOnMonth } from "../services/services";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface Festival {
  date: string;
  name: string;
  description: string;
  time: string;
  location: string;
}

export function EventCalendar() {
  const [value, setValue] = useState<Value>(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [page, setPage] = useState(1);

  const formatDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const fetchCalender = async (date: Date) => {
    try {
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const response = await getApiFestivalBasedOnMonth(month, year, page);
      const data = response.data.data.festival;
      if (Array.isArray(data)) {
        const filteredData: any = data.map(
          ({ date, name, description, time, location }) => ({
            date: date,
            name,
            description,
            time,
            location
          })
        );
        setFestivals(filteredData);
      } else if (data && typeof data === "object") {
        setFestivals([data]);
      } else {
        setFestivals([]);
      }
    } catch (error) {
      console.error("Error fetching calendar data:", error);
    }
  };

  const isFestivalDate = (date: Date) => {
    if (festivals.length > 0) {
      return (
        festivals.some((festival) => festival.date === formatDate(date)) ||
        false
      );
    }
  };

  const handleDateChange = (value: Value) => {
    setValue(value);
    if (value instanceof Date) {
      setSelectedDate(value);
    }
  };
  const handleActiveStartDateChange = ({
    activeStartDate
  }: {
    activeStartDate: Date | null;
  }) => {
    if (activeStartDate) {
      setSelectedDate(activeStartDate);
    }
  };
  const getDayName = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "long" });
  };
  useEffect(() => {
    fetchCalender(selectedDate);
  }, [selectedDate]);

  console.log(selectedDate);
  console.log(festivals);

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <CalendarIcon className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">
              Event Calendar
            </h2>
          </motion.div>
          <p className="text-lg text-brown/80">
            Discover upcoming festivals and auspicious dates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="calendar-container [max-width:40rem!important]"
          >
            <Calendar
              onChange={handleDateChange}
              value={value}
              onActiveStartDateChange={handleActiveStartDateChange}
              tileClassName={({ date }) =>
                isFestivalDate(date)
                  ? "bg-gold/20 text-maroon font-bold grid"
                  : ""
              }
              tileContent={({ date, view }) => {
                if (view === "month") {
                  const festival = festivals.find(
                    (festival) => festival.date === formatDate(date)
                  );
                  if (festival) {
                    const festivalName =
                      festival.name.length > 10
                        ? festival.name.slice(0, 10) + "..."
                        : festival.name;
                    return (
                      <>
                        <div className="flex flex-col items-center">
                          <span className="text-xs font-bold">
                            {getDayName(date)}
                          </span>
                          <span className="text-lg font-bold">
                            {date.getDate()}
                          </span>
                          <span className="text-xs">{festivalName}</span>
                        </div>
                      </>
                    );
                  } else {
                    return (
                      <>
                        <span className="text-xs font-bold">
                          {date.getDate()}
                        </span>
                      </>
                    );
                  }
                }
                if (view === "year") {
                  return (
                    <>
                      <span className="text-xs font-bold">
                        {" "}
                        {date.toLocaleString("default", { month: "long" })}
                      </span>
                    </>
                  );
                }
              }}
            />
            <style>{`
                            .react-calendar__tile abbr {
                                display: none;
                            }
                        `}</style>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-cream p-6 rounded-lg shadow-lg"
          >
            <h3 className="font-poppins font-bold text-xl text-brown mb-6 flex items-center">
              <Star className="w-5 h-5 text-gold mr-2" />
              Festivals in{" "}
              {selectedDate.toLocaleString("default", {
                month: "long",
                year: "numeric"
              })}
            </h3>

            {festivals.length > 0 ? (
              <div className="space-y-4">
                {festivals.map((festival, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={
                      festival.date == formatDate(selectedDate)
                        ? "bg-maroon p-4 rounded-lg shadow hover:shadow-md transition-shadow"
                        : "bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow"
                    }
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4
                          className={
                            festival.date == formatDate(selectedDate)
                              ? "font-poppins font-bold text-lg text-white mb-1"
                              : "font-poppins font-bold text-lg text-maroon mb-1"
                          }
                        >
                          {festival.name}
                        </h4>
                        <p
                          className={
                            festival.date == formatDate(selectedDate)
                              ? "text-white/70 mb-2"
                              : "text-brown/70 mb-2"
                          }
                        >
                          {festival.description}
                        </p>
                        <div
                          className={
                            festival.date == formatDate(selectedDate)
                              ? "space-y-1 text-sm text-white/70"
                              : "space-y-1 text-sm text-brown/70"
                          }
                        >
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4" />
                            {new Date(festival.date).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "long",
                                month: "long",
                                day: "numeric"
                              }
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Timer className="w-4 h-4" />
                            {festival.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-brown/60">
                <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No festivals scheduled for this month</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
