{ config, lib, pkgs, ... }:

let
  cfg = config.services.pdfgrid;
in
{
  options.services.pdfgrid = {
    enable = lib.mkEnableOption "PDFGrid - Professional PDF Tools";

    package = lib.mkOption {
      type = lib.types.package;
      default = pkgs.pdfgrid;
      defaultText = lib.literalExpression "pkgs.pdfgrid";
      description = "The PDFGrid package to use.";
    };

    port = lib.mkOption {
      type = lib.types.port;
      default = 3000;
      description = "Port to listen on.";
    };
  };

  config = lib.mkIf cfg.enable {
    nixpkgs.overlays = [
      (final: prev: {
        pdfgrid = final.callPackage ./package.nix { };
      })
    ];

    systemd.user.services.pdfgrid = {
      Unit = {
        Description = "PDFGrid PDF Tools";
        After = [ "network.target" ];
      };

      Service = {
        ExecStart = "${cfg.package}/bin/pdfgrid";
        Restart = "on-failure";
        Environment = [
          "PDFGRID_PORT=${toString cfg.port}"
        ];
      };

      Install = {
        WantedBy = [ "default.target" ];
      };
    };
  };
}
