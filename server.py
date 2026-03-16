from flask import Flask, request, jsonify

app = Flask(__name__)

students = []
total_seats = 20


@app.route("/students", methods=["GET"])
def get_students():
    return jsonify(students)


@app.route("/allocate", methods=["POST"])
def allocate_seat():
    data = request.json
    name = data.get("name")
    roll = data.get("roll")

    if not name or not roll:
        return jsonify({"message": "Name and Roll are required"}), 400

    # check duplicate
    for s in students:
        if s["roll"] == roll or s["name"].lower() == name.lower():
            return jsonify({"message": "Student already allocated"}), 400

    # find next seat
    allocated = [s["seat"] for s in students]
    seat_no = 1
    while seat_no in allocated and seat_no <= total_seats:
        seat_no += 1

    if seat_no > total_seats:
        return jsonify({"message": "All seats are allocated"}), 400

    student = {
        "seat": seat_no,
        "name": name,
        "roll": roll
    }

    students.append(student)

    return jsonify({
        "message": f"Seat {seat_no} allocated",
        "student": student
    })


@app.route("/delete", methods=["POST"])
def delete_student():
    data = request.json
    value = data.get("value")

    for s in students:
        if str(s["seat"]) == value or s["name"].lower() == value.lower():
            students.remove(s)
            return jsonify({"message": "Allocation removed"})

    return jsonify({"message": "Student not found"}), 404


if __name__ == "__main__":
    app.run(debug=True)