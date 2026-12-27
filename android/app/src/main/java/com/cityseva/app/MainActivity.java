package com.cityseva.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(Alerts.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // The local HTML launch view takes over when the WebView draws its first frame.
        if (getBridge() != null) {
            getBridge().getWebView().setBackgroundColor(0xfffcfbf7);
        }
    }
}


