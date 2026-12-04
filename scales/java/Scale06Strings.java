import java.util.Arrays;

public class Scale06Strings {
    public static void main(String[] args) {
        String title = "Nocturne in E-flat";
        String composer = "Chopin";

        System.out.println(title.length());
        System.out.println(title.toUpperCase());
        System.out.println(title.contains("Nocturne"));
        System.out.println(title.substring(0, 8));
        System.out.println(title.split(" "));
        System.out.println(Arrays.toString(title.split(" ")));
        System.out.println(composer + " - " + title);
        System.out.println("Élan".length());
    }
}
