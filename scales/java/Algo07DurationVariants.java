import java.time.Duration;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

public class Algo07DurationVariants {
    static String withIfElse(int total) {
        int minutes = total / 60;
        int seconds = total % 60;
        if (seconds < 10) {
            return minutes + ":0" + seconds;
        }
        return minutes + ":" + seconds;
    }

    static String withFormat(int total) {
        return String.format("%d:%02d", total / 60, total % 60);
    }

    static String withDuration(int total) {
        Duration duration = Duration.ofSeconds(total);
        return String.format("%d:%02d", duration.toMinutes(), duration.toSecondsPart());
    }

    static String withLocalTime(int total) {
        return LocalTime.ofSecondOfDay(total).format(DateTimeFormatter.ofPattern("mm:ss"));
    }

    public static void main(String[] args) {
        System.out.println(withIfElse(185) + " " + withFormat(185) + " " + withDuration(185) + " " + withLocalTime(185));
        System.out.println(withIfElse(3725) + " " + withDuration(3725) + " " + withLocalTime(3725));
    }
}
