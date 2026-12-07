public class Scale07Functions {
    static String formatDuration(int totalSeconds) {
        int minutes = totalSeconds / 60;
        int seconds = totalSeconds % 60;
        return minutes + ":" + String.format("%02d", seconds);
    }

    static String formatDuration(int minutes, int seconds) {
        return formatDuration(minutes * 60 + seconds);
    }

    public static void main(String[] args) {
        System.out.println(formatDuration(185));
        System.out.println(formatDuration(42));
        System.out.println(formatDuration(3, 5));
    }
}
