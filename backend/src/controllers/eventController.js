// Dummy in-memory data (replace with DB later)
let events = []; 
let idCounter = 1;

export const createEvent = (req, res) => {
  const { title, date, location } = req.body;

  const newEvent = {
    id: idCounter++,
    title,
    date,
    location,
  };

  events.push(newEvent);

  res.status(201).json({ message: "Event created", event: newEvent });
};

export const getAllEvents = (req, res) => {
  res.json(events);
};

export const getEventById = (req, res) => {
  const event = events.find((e) => e.id == req.params.id);

  if (!event) return res.status(404).json({ message: "Event not found" });

  res.json(event);
};

export const updateEvent = (req, res) => {
  const event = events.find((e) => e.id == req.params.id);

  if (!event) return res.status(404).json({ message: "Event not found" });

  Object.assign(event, req.body);

  res.json({ message: "Event updated", event });
};

export const deleteEvent = (req, res) => {
  events = events.filter((e) => e.id != req.params.id);

  res.json({ message: "Event deleted" });
};
