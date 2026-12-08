package app.mundusminor;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // App bord à bord : le CSS gère les encoches (env(safe-area-inset-*))
        EdgeToEdge.enable(this);
        super.onCreate(savedInstanceState);
    }
}
